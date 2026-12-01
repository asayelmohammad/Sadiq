
<?php

require_once __DIR__ . "/../../vendor/autoload.php";

use Smalot\PdfParser\Parser;
use PhpOffice\PhpWord\IOFactory;

class FileExtractor
{
    /**
     * استخراج النص من ملف PDF أو DOCX
     */
    public static function extractText(string $filePath, string $extension): string
    {
        if (!file_exists($filePath)) {
            throw new Exception("ملف العقد غير موجود.");
        }

        $extension = strtolower($extension);

        if ($extension === "pdf") {
            $text = self::extractPdf($filePath);
        } elseif ($extension === "docx") {
            $text = self::extractDocx($filePath);
        } else {
            throw new Exception("نوع الملف غير مدعوم.");
        }

        // تنظيف النص
        $text = self::cleanText($text);

        if (mb_strlen($text, "UTF-8") < 30) {
            throw new Exception(
                "تعذر استخراج نص كافٍ من الملف. قد يكون PDF مصورًا ويحتاج إلى OCR."
            );
        }

        return $text;
    }

    /**
     * استخراج النص من PDF
     */
    private static function extractPdf(string $filePath): string
    {
        $parser = new Parser();

        $pdf = $parser->parseFile($filePath);

        return $pdf->getText();
    }

    /**
     * استخراج النص من DOCX
     */
    private static function extractDocx(string $filePath): string
    {
        $document = IOFactory::load($filePath);

        $text = [];

        foreach ($document->getSections() as $section) {
            foreach ($section->getElements() as $element) {
                self::collectElementText($element, $text);
            }
        }

        return implode("\n", $text);
    }

    /**
     * قراءة عناصر Word بما فيها الفقرات والجداول
     */
    private static function collectElementText($element, array &$text): void
    {
        // النصوص العادية
        if (method_exists($element, "getText")) {
            $value = $element->getText();

            if (is_string($value) && trim($value) !== "") {
                $text[] = $value;
            }

            return;
        }

        // العناصر المركبة مثل TextRun
        if (method_exists($element, "getElements")) {
            foreach ($element->getElements() as $child) {
                self::collectElementText($child, $text);
            }

            return;
        }

        // الجداول
        if (method_exists($element, "getRows")) {
            foreach ($element->getRows() as $row) {
                foreach ($row->getCells() as $cell) {
                    foreach ($cell->getElements() as $child) {
                        self::collectElementText($child, $text);
                    }
                }
            }
        }
    }

    /**
     * تنظيف النص المستخرج
     */
    private static function cleanText(string $text): string
    {
        // توحيد نهايات الأسطر
        $text = str_replace(["\r\n", "\r"], "\n", $text);

        // إزالة المسافات المتكررة
        $text = preg_replace("/[ \t]+/u", " ", $text);

        // تقليل الأسطر الفارغة المتكررة
        $text = preg_replace("/\n{3,}/u", "\n\n", $text);

        return trim($text);
    }
}
