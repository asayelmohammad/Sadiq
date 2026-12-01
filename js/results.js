/* ==============================
   SADIQ - Results JavaScript
   ============================== */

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

// Close Menu When Clicking Outside

document.addEventListener("click", function (event) {
  if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
    navLinks.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.textContent = "☰";
  }
});

// 2. Current Year

document.getElementById("currentYear").textContent = new Date().getFullYear();

// 3. Demo Contract Information

// هذه بيانات تجريبية للتصميم فقط

const contractSummary = {
  type: "عقد عمل",

  parties: "صاحب العمل والموظف",

  duration: "سنة واحدة",

  value: "غير محددة في النموذج",
};

// Display Contract Information

document.getElementById("summaryType").textContent = contractSummary.type;

document.getElementById("summaryParties").textContent = contractSummary.parties;

document.getElementById("summaryDuration").textContent =
  contractSummary.duration;

document.getElementById("summaryValue").textContent = contractSummary.value;

// 4. Demo Analysis Data

const analysisData = {
  rights: [
    {
      number: "البند الأول",

      page: "الصفحة 2",

      title: "حقوق الموظف",

      original: "يلتزم صاحب العمل بتوفير بيئة عمل مناسبة للموظف.",

      explanation:
        "هذا البند يوضح أن صاحب العمل مسؤول عن توفير بيئة عمل مناسبة، وهو التزام يقع على عاتقه.",

      recommendation:
        "يُفضّل توضيح تفاصيل بيئة العمل والالتزامات المرتبطة بها.",

      severity: "low",

      severityText: "ملاحظة واضحة",
    },
  ],

  penalties: [
    {
      number: "البند الثاني",

      page: "الصفحة 3",

      title: "الشرط الجزائي",

      original:
        "في حال الإخلال بأي شرط من شروط العقد، يحق للطرف المتضرر المطالبة بالتعويض.",

      explanation:
        "النص يذكر حق المطالبة بالتعويض، لكنه لا يحدد طريقة احتساب التعويض أو آلية تقديره.",

      recommendation:
        "يُنصح بتوضيح آلية تحديد التعويض والحالات التي يستحق فيها.",

      severity: "medium",

      severityText: "يحتاج إلى توضيح",
    },
  ],

  gaps: [
    {
      number: "البند الثالث",

      page: "الصفحة 4",

      title: "غياب آلية الإشعار",

      original: "يجدد العقد تلقائياً عند انتهاء مدته.",

      explanation:
        "لم يوضح النص مدة الإشعار المطلوبة قبل عدم الرغبة في التجديد.",

      recommendation:
        "يُفضّل تحديد مدة الإشعار وطريقة إرسال الإشعار للطرف الآخر.",

      severity: "high",

      severityText: "ملاحظة مهمة",
    },
  ],

  financial: [
    {
      number: "البند الرابع",

      page: "الصفحة 5",

      title: "الالتزامات المالية",

      original: "يتم صرف المستحقات المالية وفق الإجراءات المعتمدة.",

      explanation: "لم يتم تحديد موعد الصرف بشكل واضح في النص التوضيحي.",

      recommendation: "يُنصح بتحديد مواعيد الصرف والمبالغ وآلية السداد.",

      severity: "medium",

      severityText: "يحتاج إلى توضيح",
    },
  ],

  duration: [
    {
      number: "البند الخامس",

      page: "الصفحة 5",

      title: "مدة العقد",

      original: "مدة العقد سنة واحدة قابلة للتجديد.",

      explanation:
        "يوضح النص مدة العقد وإمكانية التجديد، ويحتاج إلى تحديد آلية التجديد والإشعار.",

      recommendation: "تحديد تاريخ بداية العقد ونهايته وشروط التجديد.",

      severity: "info",

      severityText: "للمراجعة",
    },
  ],

  termination: [
    {
      number: "البند السادس",

      page: "الصفحة 6",

      title: "إنهاء العقد",

      original: "يجوز إنهاء العقد وفق الشروط المتفق عليها بين الطرفين.",

      explanation:
        "العبارة عامة ولا تحدد الحالات والإجراءات المطلوبة لإنهاء العقد.",

      recommendation:
        "توضيح حالات الإنهاء والإشعار والآثار المالية المترتبة عليه.",

      severity: "medium",

      severityText: "يحتاج إلى توضيح",
    },
  ],

  responsibilities: [
    {
      number: "البند السابع",

      page: "الصفحة 7",

      title: "مسؤوليات الأطراف",

      original: "يلتزم كل طرف بتنفيذ الالتزامات الواردة في العقد.",

      explanation:
        "يجب أن تكون مسؤوليات كل طرف محددة بشكل واضح حتى لا يحدث اختلاف في تفسير الالتزامات.",

      recommendation: "تحديد مسؤوليات صاحب العمل والموظف بشكل منفصل.",

      severity: "info",

      severityText: "للمراجعة",
    },
  ],

  legal: [
    {
      number: "المراجعة النظامية",

      page: "تحتاج إلى تحقق",

      title: "الأنظمة السعودية ذات الصلة",

      original: "لا يوجد نص نظامي موثق مرتبط بهذه البيانات التجريبية.",

      explanation:
        "لا يمكن إصدار حكم على توافق العقد مع الأنظمة السعودية دون مراجعة نوع العقد ونصوصه ومراجعه النظامية المحدثة.",

      recommendation:
        "يجب ربط التحليل بمصادر الأنظمة السعودية الرسمية والتحقق من انطباقها على العقد.",

      severity: "info",

      severityText: "للمراجعة",
    },
  ],
};

// 5. Map Analysis Categories to HTML

const categoryElements = {
  rights: document.getElementById("rightsContent"),

  penalties: document.getElementById("penaltiesContent"),

  gaps: document.getElementById("gapsContent"),

  financial: document.getElementById("financialContent"),

  duration: document.getElementById("durationContent"),

  termination: document.getElementById("terminationContent"),

  responsibilities: document.getElementById("responsibilitiesContent"),

  legal: document.getElementById("legalContent"),
};

// 6. Create Clause Card

function createClauseCard(clause) {
  const card = document.createElement("article");

  card.className = "clause-card";

  // Top Information

  const top = document.createElement("div");

  top.className = "clause-top";

  const number = document.createElement("span");

  number.className = "clause-number";

  number.textContent = clause.number;

  const page = document.createElement("span");

  page.className = "page-number";

  page.textContent = clause.page;

  const severity = document.createElement("span");

  severity.className = "severity " + clause.severity;

  severity.textContent = clause.severityText;

  top.appendChild(number);

  top.appendChild(page);

  top.appendChild(severity);

  // Clause Title

  const title = document.createElement("h4");

  title.textContent = clause.title;

  // Original Text

  const originalLabel = document.createElement("div");

  originalLabel.className = "clause-label";

  originalLabel.textContent = "النص الأصلي للبند";

  const original = document.createElement("p");

  original.className = "original-text";

  original.textContent = clause.original;

  // Explanation

  const explanationLabel = document.createElement("div");

  explanationLabel.className = "clause-label";

  explanationLabel.textContent = "الشرح المبسط";

  const explanation = document.createElement("p");

  explanation.className = "explanation";

  explanation.textContent = clause.explanation;

  // Recommendation

  const recommendationLabel = document.createElement("div");

  recommendationLabel.className = "clause-label";

  recommendationLabel.textContent = "التوصية";

  const recommendation = document.createElement("p");

  recommendation.className = "recommendation";

  recommendation.textContent = clause.recommendation;

  // Add Elements

  card.appendChild(top);

  card.appendChild(title);

  card.appendChild(originalLabel);

  card.appendChild(original);

  card.appendChild(explanationLabel);

  card.appendChild(explanation);

  card.appendChild(recommendationLabel);

  card.appendChild(recommendation);

  return card;
}

// 7. Display Analysis Categories

function displayAnalysis() {
  Object.keys(analysisData).forEach(function (category) {
    const container = categoryElements[category];

    const clauses = analysisData[category];

    container.innerHTML = "";

    if (clauses.length === 0) {
      const emptyMessage = document.createElement("p");

      emptyMessage.className = "empty-category";

      emptyMessage.textContent = "لا توجد ملاحظات مسجلة في هذا القسم.";

      container.appendChild(emptyMessage);

      return;
    }

    clauses.forEach(function (clause) {
      const card = createClauseCard(clause);

      container.appendChild(card);
    });
  });
}

// 8. Calculate Analysis Statistics

function calculateStatistics() {
  const allClauses = Object.values(analysisData).flat();

  const clearCount = allClauses.filter(function (item) {
    return item.severity === "low";
  }).length;

  const clarifyCount = allClauses.filter(function (item) {
    return item.severity === "medium";
  }).length;

  const importantCount = allClauses.filter(function (item) {
    return item.severity === "high";
  }).length;

  const addCount = 1;

  document.getElementById("clearCount").textContent = clearCount;

  document.getElementById("clarifyCount").textContent = clarifyCount;

  document.getElementById("importantCount").textContent = importantCount;

  document.getElementById("addCount").textContent = addCount;
}

// 9. Display Final Recommendations

const recommendations = [
  "مراجعة البنود التي تحتاج إلى توضيح قبل التوقيع.",

  "التأكد من تحديد الالتزامات المالية ومواعيد السداد.",

  "توضيح آلية التجديد والإشعار وإنهاء العقد.",

  "التحقق من مسؤوليات كل طرف بشكل دقيق.",

  "الرجوع إلى مختص قانوني عند وجود بنود ذات أثر مهم.",
];

function displayRecommendations() {
  const recommendationsList = document.getElementById("recommendationsList");

  recommendationsList.innerHTML = "";

  recommendations.forEach(function (recommendation) {
    const item = document.createElement("li");

    item.textContent = recommendation;

    recommendationsList.appendChild(item);
  });
}

// 10. Print Report

const printButton = document.getElementById("printButton");

const bottomPrintButton = document.getElementById("bottomPrintButton");

function printReport() {
  window.print();
}

printButton.addEventListener("click", printReport);

bottomPrintButton.addEventListener("click", printReport);

// 11. Initialize Results Page

function initializeResults() {
  displayAnalysis();

  calculateStatistics();

  displayRecommendations();

  console.log("SADIQ - Results Page Loaded Successfully");
}

// Start Page

initializeResults();
