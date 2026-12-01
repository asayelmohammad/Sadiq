// SADIQ Contact Page

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");
  const opened = navLinks.classList.contains("show");
  menuToggle.textContent = opened ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", opened);
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

// Character Counter
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");

messageInput.addEventListener("input", function () {
  charCount.textContent = messageInput.value.length;
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  formMessage.className = "form-message";
  formMessage.textContent = "";

  if (!contactForm.reportValidity()) return;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value;
  const message = messageInput.value.trim();

  if (!name || !email || !subject || !message) {
    formMessage.textContent = "يرجى تعبئة جميع الحقول.";
    formMessage.classList.add("error");
    return;
  }

  // لا يوجد خادم لإرسال الرسائل حتى الآن.
  // نجهز الرسالة في البريد الإلكتروني للمستخدم.

  const mailSubject = encodeURIComponent("رسالة من منصة صادق: " + subject);

  const mailBody = encodeURIComponent(
    "الاسم: " +
      name +
      "\nالبريد الإلكتروني: " +
      email +
      "\nالموضوع: " +
      subject +
      "\n\nالرسالة:\n" +
      message,
  );

  const recipient = "YOUR_EMAIL@example.com";

  if (recipient === "YOUR_EMAIL@example.com") {
    formMessage.textContent =
      "النموذج يعمل، لكن يجب إضافة البريد الرسمي للمنصة في ملف contact.js قبل إرسال الرسائل.";
    formMessage.classList.add("error");
    return;
  }

  window.location.href =
    "mailto:" + recipient + "?subject=" + mailSubject + "&body=" + mailBody;
});

console.log("SADIQ Contact Page Loaded");
