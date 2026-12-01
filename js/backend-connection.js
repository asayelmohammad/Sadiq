document.addEventListener(
  "click",
  async function (event) {
    const button = event.target.closest("#analyzeButton");

    if (!button) return;

    // إيقاف حدث التحليل القديم مؤقتًا
    event.preventDefault();
    event.stopImmediatePropagation();

    const statusMessage = document.getElementById("statusMessage");
    const contractType = document.getElementById("contractType");
    const otherType = document.getElementById("otherType");
    const privacyConsent = document.getElementById("privacyConsent");

    function showUploadMessage(message, type = "error") {
      statusMessage.textContent = message;
      statusMessage.className = `status-message ${type}`;
    }

    // قراءة الملفات من نفس المصفوفة التي تستخدمها المعاينة
    if (typeof uploadedFiles === "undefined") {
      showUploadMessage(
        "تعذر الوصول إلى الملفات المختارة. تأكدي من تحميل analysis.js أولاً.",
      );
      return;
    }

    const pdfFiles = uploadedFiles.filter((item) => item.type === "pdf");

    if (uploadedFiles.length === 0) {
      showUploadMessage("يرجى اختيار ملف العقد أولاً.");
      return;
    }

    // نسمح بملف PDF واحد فقط حاليًا
    if (uploadedFiles.length !== 1 || pdfFiles.length !== 1) {
      showUploadMessage(
        "النسخة الحالية تدعم رفع ملف PDF واحد فقط. احذفي الملفات الأخرى مؤقتًا.",
      );
      return;
    }

    const contract = pdfFiles[0].file;

    if (contractType.value === "") {
      showUploadMessage("يرجى اختيار نوع العقد.");
      return;
    }

    if (
      contractType.value === "أخرى" &&
      (!otherType || otherType.value.trim() === "")
    ) {
      showUploadMessage("يرجى تحديد نوع العقد.");
      return;
    }

    if (!privacyConsent.checked) {
      showUploadMessage("يرجى الموافقة على سياسة الخصوصية.");
      return;
    }

    const formData = new FormData();
    formData.append("contract", contract);

    const originalButtonHTML = button.innerHTML;

    try {
      button.disabled = true;
      button.textContent = "جاري رفع العقد...";

      showUploadMessage("جاري رفع العقد إلى الخادم...", "info");

      const response = await fetch("backend/api/upload.php", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "حدث خطأ أثناء رفع العقد.");
      }

      const contractId = result.data.contract_id;

      sessionStorage.setItem("sadiq_contract_id", contractId);

      showUploadMessage(
        `تم رفع العقد بنجاح! رقم العقد: ${contractId}`,
        "success",
      );

      console.log("SADIQ Upload Result:", result);
    } catch (error) {
      console.error("SADIQ Upload Error:", error);

      showUploadMessage(error.message || "تعذر الاتصال بالخادم.");
    } finally {
      button.disabled = false;
      button.innerHTML = originalButtonHTML;
    }
  },
  true,
);
