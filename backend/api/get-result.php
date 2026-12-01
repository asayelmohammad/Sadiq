
<?php

require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../helpers/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    sendResponse(false, "طريقة الطلب غير مسموحة.", null, 405);
}

$analysisId = filter_var(
    $_GET["analysis_id"] ?? null,
    FILTER_VALIDATE_INT
);

if (!$analysisId || $analysisId <= 0) {
    sendResponse(false, "رقم التحليل غير صالح.", null, 400);
}

try {

    // جلب التحليل واسم العقد
    $stmt = $pdo->prepare("
        SELECT
            analyses.id,
            analyses.contract_id,
            analyses.status,
            analyses.summary,
            analyses.full_result,
            analyses.created_at,
            contracts.original_name
        FROM analyses
        INNER JOIN contracts
            ON contracts.id = analyses.contract_id
        WHERE analyses.id = :id
        LIMIT 1
    ");

    $stmt->execute([
        ":id" => $analysisId
    ]);

    $analysis = $stmt->fetch();

    if (!$analysis) {
        sendResponse(false, "نتيجة التحليل غير موجودة.", null, 404);
    }

    if ($analysis["status"] !== "completed") {
        sendResponse(
            false,
            "التحليل لم يكتمل بعد.",
            [
                "status" => $analysis["status"]
            ],
            409
        );
    }

    // قراءة البيانات الإضافية المحفوظة بصيغة JSON
    $fullResult = json_decode(
        $analysis["full_result"] ?? "",
        true
    );

    if (!is_array($fullResult)) {
        sendResponse(
            false,
            "تعذر قراءة بيانات نتيجة التحليل.",
            null,
            500
        );
    }

    // جلب بنود العقد
    $clauseStmt = $pdo->prepare("
        SELECT
            id,
            clause_number,
            clause_title,
            clause_text,
            clause_category
        FROM clauses
        WHERE analysis_id = :analysis_id
        ORDER BY id ASC
    ");

    $clauseStmt->execute([
        ":analysis_id" => $analysisId
    ]);

    $clauses = $clauseStmt->fetchAll();

    // جلب الملاحظات
    $findingStmt = $pdo->prepare("
        SELECT
            id,
            clause_id,
            finding_type,
            severity,
            title,
            description,
            recommendation
        FROM findings
        WHERE analysis_id = :analysis_id
        ORDER BY id ASC
    ");

    $findingStmt->execute([
        ":analysis_id" => $analysisId
    ]);

    $findings = $findingStmt->fetchAll();

    // إرسال النتيجة للواجهة الأمامية
    sendResponse(
        true,
        "تم جلب نتيجة التحليل بنجاح.",
        [
            "analysis_id" => (int) $analysis["id"],
            "contract_id" => (int) $analysis["contract_id"],
            "contract_name" => $analysis["original_name"],
            "status" => $analysis["status"],
            "created_at" => $analysis["created_at"],

            "contract_type" => $fullResult["contract_type"] ?? "",
            "summary" => $analysis["summary"],

            "parties" => $fullResult["parties"] ?? [],
            "clauses" => $clauses,
            "findings" => $findings,

            "rights" => $fullResult["rights"] ?? [],
            "obligations" => $fullResult["obligations"] ?? [],
            "dates" => $fullResult["dates"] ?? [],
            "amounts" => $fullResult["amounts"] ?? [],
            "missing_items" => $fullResult["missing_items"] ?? []
        ]
    );

} catch (Throwable $error) {

    error_log("Get result error: " . $error->getMessage());

    sendResponse(
        false,
        "حدث خطأ أثناء جلب نتيجة التحليل.",
        null,
        500
    );
}
