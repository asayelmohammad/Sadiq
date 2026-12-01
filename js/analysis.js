// ==============================
// SADIQ - Contract Analysis
// ==============================

// 1. Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");

  const isOpen = navLinks.classList.contains("show");

  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close Menu After Clicking a Link

document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.textContent = "☰";
  });
});

// 2. Current Year

document.getElementById("currentYear").textContent = new Date().getFullYear();

// 3. File Upload Elements

const pdfInput = document.getElementById("pdfInput");
const imageInput = document.getElementById("imageInput");
const cameraInput = document.getElementById("cameraInput");

const cameraButton = document.getElementById("cameraButton");

const previewList = document.getElementById("previewList");
const emptyState = document.getElementById("emptyState");

const fileCount = document.getElementById("fileCount");
const clearFilesButton = document.getElementById("clearFiles");

const analyzeButton = document.getElementById("analyzeButton");

const statusMessage = document.getElementById("statusMessage");

// 4. Contract Information Elements

const contractType = document.getElementById("contractType");

const otherTypeContainer = document.getElementById("otherTypeContainer");

const otherType = document.getElementById("otherType");

const privacyConsent = document.getElementById("privacyConsent");

// 5. Store Uploaded Files

let uploadedFiles = [];

let nextFileId = 1;

// 6. Open Camera

cameraButton.addEventListener("click", function () {
  cameraInput.click();
});

// 7. Listen to File Uploads

pdfInput.addEventListener("change", function () {
  handleFiles(pdfInput.files);

  pdfInput.value = "";
});

imageInput.addEventListener("change", function () {
  handleFiles(imageInput.files);

  imageInput.value = "";
});

cameraInput.addEventListener("change", function () {
  handleFiles(cameraInput.files);

  cameraInput.value = "";
});

// 8. Process Uploaded Files

function handleFiles(files) {
  let addedCount = 0;

  Array.from(files).forEach(function (file) {
    const isPDF =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    const isImage = file.type.startsWith("image/");

    if (!isPDF && !isImage) {
      showMessage("الملف " + file.name + " غير مدعوم.", "error");

      return;
    }

    // Prevent Duplicate Files

    const isDuplicate = uploadedFiles.some(function (item) {
      return (
        item.file.name === file.name &&
        item.file.size === file.size &&
        item.file.lastModified === file.lastModified
      );
    });

    if (isDuplicate) {
      return;
    }

    const fileData = {
      id: nextFileId++,

      file: file,

      url: URL.createObjectURL(file),

      type: isPDF ? "pdf" : "image",
    };

    uploadedFiles.push(fileData);

    addedCount++;
  });

  if (addedCount > 0) {
    showMessage("تمت إضافة " + addedCount + " ملف بنجاح.", "success");
  }

  updatePreview();
}

// 9. Display File Preview

function updatePreview() {
  previewList.innerHTML = "";

  fileCount.textContent = uploadedFiles.length + " ملفات";

  // Show Empty State

  if (uploadedFiles.length === 0) {
    emptyState.hidden = false;

    clearFilesButton.hidden = true;

    return;
  }

  emptyState.hidden = true;

  clearFilesButton.hidden = false;

  uploadedFiles.forEach(function (item) {
    // Main Preview Card

    const previewItem = document.createElement("div");

    previewItem.className = "preview-item";

    // Media Area

    const media = document.createElement("div");

    media.className = "preview-media";

    if (item.type === "image") {
      const img = document.createElement("img");

      img.src = item.url;

      img.alt = "معاينة " + item.file.name;

      media.appendChild(img);
    } else {
      const pdf = document.createElement("iframe");

      pdf.src = item.url;

      pdf.title = "معاينة ملف PDF";

      media.appendChild(pdf);
    }

    // File Information

    const details = document.createElement("div");

    details.className = "preview-details";

    const name = document.createElement("span");

    name.className = "preview-name";

    name.textContent = item.file.name;

    // Remove Button

    const removeButton = document.createElement("button");

    removeButton.className = "remove-file";

    removeButton.textContent = "حذف";

    removeButton.type = "button";

    removeButton.addEventListener("click", function () {
      removeFile(item.id);
    });

    details.appendChild(name);

    details.appendChild(removeButton);

    previewItem.appendChild(media);

    previewItem.appendChild(details);

    previewList.appendChild(previewItem);
  });
}

// 10. Remove One File

function removeFile(id) {
  const fileToRemove = uploadedFiles.find(function (item) {
    return item.id === id;
  });

  if (fileToRemove) {
    URL.revokeObjectURL(fileToRemove.url);
  }

  uploadedFiles = uploadedFiles.filter(function (item) {
    return item.id !== id;
  });

  updatePreview();

  showMessage("تم حذف الملف.", "success");
}

// 11. Remove All Files

clearFilesButton.addEventListener("click", function () {
  uploadedFiles.forEach(function (item) {
    URL.revokeObjectURL(item.url);
  });

  uploadedFiles = [];

  updatePreview();

  showMessage("تم حذف جميع الملفات.", "success");
});

// 12. Select Other Contract Type

contractType.addEventListener("change", function () {
  if (contractType.value === "أخرى") {
    otherTypeContainer.hidden = false;
  } else {
    otherTypeContainer.hidden = true;

    otherType.value = "";
  }
});

// 13. Display Messages

function showMessage(message, type) {
  statusMessage.textContent = message;

  statusMessage.className = "status-message " + type;
}

// 14. Start Contract Analysis

analyzeButton.addEventListener("click", function () {
  statusMessage.className = "status-message";

  statusMessage.textContent = "";

  // Check Uploaded Files

  if (uploadedFiles.length === 0) {
    showMessage("يرجى رفع ملف PDF أو صورة للعقد أولاً.", "error");

    return;
  }

  // Check Contract Type

  if (contractType.value === "") {
    showMessage("يرجى تحديد نوع العقد.", "error");

    contractType.focus();

    return;
  }

  // Check Other Contract Type

  if (contractType.value === "أخرى" && otherType.value.trim() === "") {
    showMessage("يرجى كتابة نوع العقد.", "error");

    otherType.focus();

    return;
  }

  // Check Privacy Consent

  if (!privacyConsent.checked) {
    showMessage("يرجى الموافقة على سياسة الخصوصية أولاً.", "error");

    return;
  }

  // Prepare Contract Information

  const selectedContractType =
    contractType.value === "أخرى" ? otherType.value.trim() : contractType.value;

  console.log("Contract Type:", selectedContractType);

  console.log("Uploaded Files:", uploadedFiles);

  // Current Version Has No AI Backend Yet

  showMessage(
    "تم التحقق من الملفات والبيانات بنجاح. واجهة التحليل جاهزة، وسيتم تفعيل التحليل الذكي بعد ربط خدمة استخراج النصوص والذكاء الاصطناعي.",
    "success",
  );
});

// 15. Console Message

console.log("SADIQ - Analysis Page Loaded Successfully");
