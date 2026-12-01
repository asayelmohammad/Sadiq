
<?php

require_once __DIR__ . "/../helpers/response.php";

$config = require __DIR__ . "/../config/ai.php";

if (
    empty($config["api_key"]) ||
    $config["api_key"] === "ضعي_مفتاح_Gemini_هنا"
) {
    sendResponse(
        false,
        "لم تتم إضافة مفتاح Gemini في ai.php.",
        null,
        400
    );
}

$model = $config["model"];

$url = rtrim($config["api_url"], "/")
    . "/"
    . rawurlencode($model)
    . ":generateContent";

$payload = [

    "contents" => [
        [
            "role" => "user",
            "parts" => [
                [
                    "text" => "أجب بكلمة OK فقط."
                ]
            ]
        ]
    ],

    "generationConfig" => [
        "temperature" => 0,
        "maxOutputTokens" => 20
    ]
];

$ch = curl_init($url);

curl_setopt_array($ch, [

    CURLOPT_RETURNTRANSFER => true,

    CURLOPT_POST => true,

    CURLOPT_HTTPHEADER => [
        "Content-Type: application/json",
        "x-goog-api-key: " . $config["api_key"]
    ],

    CURLOPT_POSTFIELDS => json_encode($payload),

    CURLOPT_TIMEOUT => 60,

    CURLOPT_CONNECTTIMEOUT => 20

]);

$response = curl_exec($ch);

$curlError = curl_error($ch);

$httpCode = curl_getinfo(
    $ch,
    CURLINFO_HTTP_CODE
);

curl_close($ch);

if ($response === false) {
    sendResponse(
        false,
        "فشل الاتصال بـ Gemini: " . $curlError,
        null,
        500
    );
}

$data = json_decode($response, true);

if ($httpCode < 200 || $httpCode >= 300) {

    $message = $data["error"]["message"]
        ?? "حدث خطأ في Gemini API.";

    sendResponse(
        false,
        "فشل اختبار Gemini: " . $message,
        [
            "http_code" => $httpCode,
            "model" => $model
        ],
        $httpCode
    );
}

$text = "";

foreach (
    $data["candidates"][0]["content"]["parts"] ?? []
    as $part
) {
    $text .= $part["text"] ?? "";
}

sendResponse(
    true,
    "اتصال Gemini يعمل بنجاح.",
    [
        "model" => $model,
        "response" => trim($text),
        "http_code" => $httpCode
    ]
);
