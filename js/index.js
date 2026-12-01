// ======================================
// SADIQ - Main JavaScript
// ======================================

// 1. Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen ? "✕" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("show");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.innerHTML = "☰";
    });
  });

  document.addEventListener("click", function (event) {
    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {
      navLinks.classList.remove("show");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.innerHTML = "☰";
    }
  });
}

// 2. Current Year

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// 3. Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    const targetId = this.getAttribute("href");

    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      event.preventDefault();

      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// 4. Home FAQ Accordion

const homeFAQItems = document.querySelectorAll(".home-faq-item");

homeFAQItems.forEach(function (item) {
  const question = item.querySelector(".home-faq-question");
  const icon = item.querySelector(".home-faq-icon");

  if (!question || !icon) return;

  question.addEventListener("click", function () {
    const isOpen = item.classList.contains("open");

    homeFAQItems.forEach(function (otherItem) {
      otherItem.classList.remove("open");

      const otherQuestion = otherItem.querySelector(".home-faq-question");

      const otherIcon = otherItem.querySelector(".home-faq-icon");

      if (otherQuestion) {
        otherQuestion.setAttribute("aria-expanded", "false");
      }

      if (otherIcon) {
        otherIcon.textContent = "+";
      }
    });

    if (!isOpen) {
      item.classList.add("open");

      question.setAttribute("aria-expanded", "true");

      icon.textContent = "−";
    }
  });
});

// ======================================
// 5. SADIQ SMART CHATBOT
// ======================================

const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotWindow = document.getElementById("chatbot-window");
const chatbotClose = document.getElementById("chatbot-close");

const chatbotForm = document.getElementById("chatbot-form");
const chatbotInput = document.getElementById("chatbot-input");

const chatbotMessages = document.getElementById("chatbot-messages");

const chatbotQuestions = document.querySelectorAll(
  ".chatbot-quick-questions button",
);

// التأكد من وجود جميع عناصر المساعد

if (
  chatbotToggle &&
  chatbotWindow &&
  chatbotClose &&
  chatbotForm &&
  chatbotInput &&
  chatbotMessages
) {
  // فتح المساعد

  function openChatbot() {
    chatbotWindow.hidden = false;

    chatbotToggle.setAttribute("aria-expanded", "true");

    chatbotInput.focus();
  }

  // إغلاق المساعد

  function closeChatbot() {
    chatbotWindow.hidden = true;

    chatbotToggle.setAttribute("aria-expanded", "false");
  }

  chatbotToggle.addEventListener("click", function () {
    if (chatbotWindow.hidden) {
      openChatbot();
    } else {
      closeChatbot();
    }
  });

  chatbotClose.addEventListener("click", closeChatbot);

  // إضافة الرسائل

  function addMessage(message, type) {
    const messageElement = document.createElement("div");

    messageElement.className = type === "user" ? "user-message" : "bot-message";

    messageElement.textContent = message;

    chatbotMessages.appendChild(messageElement);

    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  // ردود المساعد التجريبية

  function getBotReply(question) {
    const text = question.toLowerCase().trim();

    // الترحيب

    if (
      text.includes("مرحبا") ||
      text.includes("السلام") ||
      text.includes("اهلا") ||
      text.includes("أهلا")
    ) {
      return "أهلًا وسهلًا بك في صادق! يسعدني مساعدتك. يمكنك سؤالي عن العقود أو طريقة استخدام المنصة أو الباقات.";
    }

    // التعريف بالمنصة

    if (
      text.includes("منصة") ||
      text.includes("صادق") ||
      text.includes("الخدمات")
    ) {
      return "صادق منصة توعوية رقمية تساعدك على فهم العقود والمستندات، وتوضيح الحقوق والالتزامات والتنبيه إلى البنود المهمة بلغة عربية مبسطة.";
    }

    // طريقة الاستخدام

    if (
      text.includes("كيف") ||
      text.includes("أراجع") ||
      text.includes("ارفع") ||
      text.includes("التحليل")
    ) {
      return "يمكنك استخدام صادق من خلال الخطوات التالية:\n1- الانتقال إلى صفحة راجع عقدك.\n2- اختيار ملف العقد.\n3- تحديد نوع العقد.\n4- الموافقة على سياسة الخصوصية.\n5- بدء المراجعة.\n\nفي النسخة الحالية، رفع PDF واحد هو الخيار المدعوم.";
    }

    // الأسعار والباقات

    if (
      text.includes("سعر") ||
      text.includes("أسعار") ||
      text.includes("باقات") ||
      text.includes("الباقات") ||
      text.includes("ريال") ||
      text.includes("اشتراك")
    ) {
      return "باقات صادق المقترحة:\n\nالباقة المجانية: تحليل مستند واحد.\n\nالباقة الفردية: 19 ريالًا شهريًا، تشمل تحليل 5 مستندات.\n\nالباقة الاحترافية: 39 ريالًا شهريًا، تشمل تحليل 15 مستندًا مع تقارير أكثر تفصيلًا.\n\nباقة الشركات: يتم تحديد السعر حسب احتياجات الشركة وعدد المستندات والمستخدمين.";
    }

    // الملفات

    if (
      text.includes("ملف") ||
      text.includes("pdf") ||
      text.includes("صور") ||
      text.includes("كاميرا")
    ) {
      return "في النسخة التجريبية الحالية، رفع ملف PDF واحد هو الخيار المفعّل في النظام. أما الصور والكاميرا وتعدد الملفات فهي خيارات ظاهرة ضمن واجهة المنصة وسيتم تفعيلها لاحقًا.";
    }

    // الخصوصية

    if (
      text.includes("خصوصية") ||
      text.includes("بيانات") ||
      text.includes("أمان") ||
      text.includes("ملفاتي")
    ) {
      return "تهتم منصة صادق بخصوصية المستندات المرفوعة. ننصحك بعدم رفع مستندات لا تملك صلاحية مشاركتها، ومراجعة سياسة الخصوصية قبل الاستخدام.";
    }

    // الاستشارة القانونية

    if (
      text.includes("قانون") ||
      text.includes("محامي") ||
      text.includes("استشارة") ||
      text.includes("استشاره")
    ) {
      return "صادق منصة توعوية تساعدك على فهم العقود، لكنها لا تقدم استشارة قانونية متخصصة ولا تغني عن مراجعة محامٍ مختص.";
    }

    // الشكر

    if (text.includes("شكرا") || text.includes("شكرًا")) {
      return "العفو! يسعدني مساعدتك دائمًا. هل لديك سؤال آخر عن منصة صادق؟";
    }

    return "شكرًا لتواصلك مع صادق. يمكنني مساعدتك في التعرف على المنصة، وطريقة مراجعة العقود، والملفات المدعومة، والباقات والأسعار. حاول كتابة سؤالك بطريقة أخرى.";
  }

  // إرسال رسالة

  function sendMessage(message) {
    const question = message.trim();

    if (!question) return;

    addMessage(question, "user");

    chatbotInput.value = "";

    // رد تجريبي دون اتصال بواجهة ذكاء اصطناعي

    setTimeout(function () {
      const reply = getBotReply(question);

      addMessage(reply, "bot");
    }, 450);
  }

  // الإرسال من حقل الكتابة

  chatbotForm.addEventListener("submit", function (event) {
    event.preventDefault();

    sendMessage(chatbotInput.value);
  });

  // الأسئلة المقترحة

  chatbotQuestions.forEach(function (button) {
    button.addEventListener("click", function () {
      sendMessage(button.dataset.question || button.textContent);
    });
  });

  // إغلاق باستخدام Escape

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !chatbotWindow.hidden) {
      closeChatbot();
    }
  });

  // الحالة الأولية

  chatbotToggle.setAttribute("aria-expanded", "false");

  console.log("SADIQ Chatbot Loaded Successfully");
}

// ======================================
// 6. Console Message
// ======================================

console.log("SADIQ Platform - Main Page Loaded Successfully");
