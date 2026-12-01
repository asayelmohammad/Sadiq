
<?php

header("Content-Type: application/json; charset=utf-8");

require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../helpers/response.php";
require_once __DIR__ . "/../services/AIAnalyzer.php";

// هذا الملف يعتمد على إنشاء $pdo داخل database.php

if (!isset($pdo) || !($pdo instanceof PDO)) {
    sendResponse(
        false,
        "اتصال قاعدة البيانات غير جاهز. تحققي من database.php.",
        null,
        500
    );
}

// السماح بطلب POST فقط
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    sendResponse(
        false,
        "طريقة الطلب غير مسموحة. استخدمي POST.",
        null,
        405
    );
}

// قراءة JSON المرسل من Postman
$input = json_decode(
    file_get_contents("php://input"),
    true
);

if (!is_array($input)) {
    sendResponse(
        false,
        "بيانات JSON غير صحيحة.",
        null,
        400
    );
}

$contractId = filter_var(
    $input["contract_id"] ?? null,
    FILTER_VALIDATE_INT
);

if (!$contractId || $contractId < 1) {
    sendResponse(
        false,
        "رقم العقد غير صالح.",
        null,
        400
    );
}

$analysisId = null;

try {

    // 1. جلب نص العقد من قاعدة البيانات
    $stmt = $pdo->prepare("
        SELECT id, extracted_text
        FROM contracts
        WHERE id = :id
        LIMIT 1
    ");

    $stmt->execute([
        ":id" => $contractId
    ]);

    $contract = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$contract) {
        sendResponse(
            false,
            "العقد غير موجود في قاعدة البيانات.",
            null,
            404
        );
    }

    $contractText = trim(
        $contract["extracted_text"] ?? ""
    );

    if ($contractText === "") {
        sendResponse(
            false,
            "لا يوجد نص مستخرج من العقد لتحليله.",
            null,
            422
        );
    }

    // 2. قراءة إعدادات Gemini
    $aiConfig = require __DIR__ . "/../config/ai.php";

    // 3. إنشاء سجل التحليل
    $stmt = $pdo->prepare("
        INSERT INTO analyses
            (contract_id, status, ai_provider, ai_model)
        VALUES
            (:contract_id, :status, :ai_provider, :ai_model)
    ");

    $stmt->execute([
        ":contract_id" => $contractId,
        ":status" => "processing",
        ":ai_provider" => "Google Gemini",
        ":ai_model" => $aiConfig["model"]
    ]);

    $analysisId = (int)$pdo->lastInsertId();

    // 4. إرسال العقد إلى Gemini
    $analyzer = new AIAnalyzer();

    $result = $analyzer->analyze($contractText);

    // 5. حفظ البنود والملاحظات والنتيجة
    $pdo->beginTransaction();

    $clauseMap = [];

    $clausesCount = 0;
    $findingsCount = 0;

    // حفظ البنود
    $clauseStmt = $pdo->prepare("
        INSERT INTO clauses
        (
            analysis_id,
            clause_number,
            clause_title,
            clause_text,
            clause_category
        )
        VALUES
        (
            :analysis_id,
            :clause_number,
            :clause_title,
            :clause_text,
            :clause_category
        )
    ");

    foreach ($result["clauses"] as $clause) {

        if (!is_array($clause)) {
            continue;
        }

        $clauseNumber = trim(
            (string)($clause["clause_number"] ?? "")
        );

        $clauseStmt->execute([

            ":analysis_id" => $analysisId,

            ":clause_number" => $clauseNumber,

            ":clause_title" =>
                $clause["clause_title"] ?? "",

            ":clause_text" =>
                $clause["clause_text"] ?? "",

            ":clause_category" =>
                $clause["clause_category"] ?? ""

        ]);

        $clauseId = (int)$pdo->lastInsertId();

        // ربط الملاحظات بالبند عند توفر رقمه
        if (
            $clauseNumber !== "" &&
            !isset($clauseMap[$clauseNumber])
        ) {
            $clauseMap[$clauseNumber] = $clauseId;
        }

        $clausesCount++;
    }

    // حفظ الملاحظات والمخاطر
    $findingStmt = $pdo->prepare("
        INSERT INTO findings
        (
            analysis_id,
            clause_id,
            finding_type,
            severity,
            title,
            description,
            recommendation
        )
        VALUES
        (
            :analysis_id,
            :clause_id,
            :finding_type,
            :severity,
            :title,
            :description,
            :recommendation
        )
    ");

    foreach ($result["findings"] as $finding) {

        if (!is_array($finding)) {
            continue;
        }

        $findingClauseNumber = trim(
            (string)($finding["clause_number"] ?? "")
        );

        $clauseId = null;

        if (
            $findingClauseNumber !== "" &&
            isset($clauseMap[$findingClauseNumber])
        ) {
            $clauseId = $clauseMap[$findingClauseNumber];
        }

        $findingStmt->execute([

            ":analysis_id" => $analysisId,

            ":clause_id" => $clauseId,

            ":finding_type" =>
                $finding["finding_type"] ?? "",

            ":severity" =>
                $finding["severity"] ?? "info",

            ":title" =>
                $finding["title"] ?? "",

            ":description" =>
                $finding["description"] ?? "",

            ":recommendation" =>
                $finding["recommendation"] ?? ""

        ]);

        $findingsCount++;
    }

    // 6. حفظ نتيجة التحليل الكاملة بصيغة JSON
    $fullResult = json_encode(
        $result,
        JSON_UNESCAPED_UNICODE |
        JSON_INVALID_UTF8_SUBSTITUTE
    );

    if ($fullResult === false) {
        throw new Exception("تعذر تجهيز نتيجة التحليل للحفظ.");
    }

    $updateStmt = $pdo->prepare("
        UPDATE analyses
        SET
            status = :status,
            summary = :summary,
            full_result = :full_result,
            ai_provider = :ai_provider,
            ai_model = :ai_model,
            error_message = NULL
        WHERE id = :id
    ");

    $updateStmt->execute([

        ":status" => "completed",

        ":summary" => $result["summary"] ?? "",

        ":full_result" => $fullResult,

        ":ai_provider" => "Google Gemini",

        ":ai_model" => $aiConfig["model"],

        ":id" => $analysisId

    ]);

    $pdo->commit();

    // 7. إرسال نتيجة النجاح
    sendResponse(
        true,
        "اكتمل تحليل العقد باستخدام Gemini بنجاح.",
        [
            "contract_id" => $contractId,
            "analysis_id" => $analysisId,
            "ai_provider" => "Google Gemini",
            "ai_model" => $aiConfig["model"],
            "clauses_count" => $clausesCount,
            "findings_count" => $findingsCount,
            "result_url" =>
                "get-result.php?analysis_id=" . $analysisId
        ],
        200
    );

} catch (Throwable $error) {

    // التراجع عن عملية الحفظ عند حدوث خطأ
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    // تحديث سجل التحليل بحالة الفشل
    if ($analysisId !== null) {

        try {

            $errorStmt = $pdo->prepare("
                UPDATE analyses
                SET
                    status = :status,
                    error_message = :error_message
                WHERE id = :id
            ");

            $errorStmt->execute([

                ":status" => "failed",

                ":error_message" => mb_substr(
                    $error->getMessage(),
                    0,
                    5000,
                    "UTF-8"
                ),

                ":id" => $analysisId

            ]);

        } catch (Throwable $databaseError) {
            error_log(
                "Failed to update analysis status: " .
                $databaseError->getMessage()
            );
        }
    }

    error_log(
        "SADIQ Gemini analysis error: " .
        $error->getMessage()
    );

    sendResponse(
        false,
        "تعذر إكمال تحليل العقد: " . $error->getMessage(),
        [
            "contract_id" => $contractId,
            "analysis_id" => $analysisId
        ],
        500
    );
}
