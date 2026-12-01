
<?php

require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../helpers/response.php";
require_once __DIR__ . "/../services/FileExtractor.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    sendResponse(false, "طريقة الطلب غير مسموحة.", null, 405);
}

if (!isset($_FILES["contract"])) {
    sendResponse(false, "لم يتم إرسال ملف العقد.", null, 400);
}

$file = $_FILES["contract"];

if ($file["error"] !== UPLOAD_ERR_OK) {
    sendResponse(false, "حدث خطأ أثناء رفع الملف.", null, 400);
}

// الحد الأقصى 10 ميجابايت
$maxSize = 10 * 1024 * 1024;

if ($file["size"] <= 0 || $file["size"] > $maxSize) {
    sendResponse(false, "حجم الملف غير مسموح. الحد الأقصى 10MB.", null, 400);
}

$originalName = basename($file["name"]);
$extension = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));

if (!in_array($extension, ["pdf", "docx"], true)) {
    sendResponse(false, "نقبل ملفات PDF وDOCX فقط.", null, 400);
}

if (!is_uploaded_file($file["tmp_name"])) {
    sendResponse(false, "الملف المرفوع غير صالح.", null, 400);
}

// فحص نوع الملف الفعلي
$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($file["tmp_name"]);

if ($extension === "pdf" && $mime !== "application/pdf") {
    sendResponse(false, "محتوى الملف لا يتطابق مع امتداد PDF.", null, 400);
}

if (
    $extension === "docx" &&
    !in_array($mime, [
        "application/zip",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ], true)
) {
    sendResponse(false, "محتوى الملف لا يتطابق مع امتداد DOCX.", null, 400);
}

// فحص توقيع PDF أو بنية DOCX
if ($extension === "pdf") {

    $handle = fopen($file["tmp_name"], "rb");
    $signature = $handle ? fread($handle, 5) : "";
    if ($handle) {
        fclose($handle);
    }

    if ($signature !== "%PDF-") {
        sendResponse(false, "ملف PDF غير صالح.", null, 400);
    }

} else {

    if (!class_exists("ZipArchive")) {
        sendResponse(false, "إضافة ZIP غير مفعلة في PHP.", null, 500);
    }

    $zip = new ZipArchive();

    if ($zip->open($file["tmp_name"]) !== true) {
        sendResponse(false, "ملف Word غير صالح.", null, 400);
    }

    $validDocx = (
        $zip->locateName("[Content_Types].xml") !== false &&
        $zip->locateName("word/document.xml") !== false
    );

    $zip->close();

    if (!$validDocx) {
        sendResponse(false, "بنية ملف Word غير صحيحة.", null, 400);
    }
}

// إنشاء اسم تخزين عشوائي
$storedName = bin2hex(random_bytes(16)) . "." . $extension;

$storageDirectory = __DIR__ . "/../../storage/contracts";

if (!is_dir($storageDirectory)) {
    if (!mkdir($storageDirectory, 0750, true)) {
        sendResponse(false, "تعذر تجهيز مجلد تخزين العقود.", null, 500);
    }
}

$destination = $storageDirectory . "/" . $storedName;

if (!move_uploaded_file($file["tmp_name"], $destination)) {
    sendResponse(false, "تعذر حفظ ملف العقد.", null, 500);
}

try {

    // استخراج النص من العقد
    $extractedText = FileExtractor::extractText(
        $destination,
        $extension
    );

    // حفظ بيانات العقد
    $sql = "
        INSERT INTO contracts
        (
            original_name,
            stored_name,
            file_type,
            file_size,
            status,
            extracted_text
        )
        VALUES
        (
            :original_name,
            :stored_name,
            :file_type,
            :file_size,
            'uploaded',
            :extracted_text
        )
    ";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ":original_name" => $originalName,
        ":stored_name" => $storedName,
        ":file_type" => $extension,
        ":file_size" => $file["size"],
        ":extracted_text" => $extractedText
    ]);

    $contractId = (int) $pdo->lastInsertId();

    sendResponse(
        true,
        "تم رفع العقد واستخراج النص بنجاح.",
        [
            "contract_id" => $contractId,
            "file_name" => $originalName,
            "file_type" => $extension,
            "file_size" => $file["size"]
        ],
        201
    );

} catch (Throwable $error) {

    // حذف الملف إذا فشلت عملية المعالجة أو الحفظ
    if (file_exists($destination)) {
        unlink($destination);
    }

    error_log("Contract upload error: " . $error->getMessage());

    sendResponse(
        false,
        $error->getMessage(),
        null,
        500
    );
}
