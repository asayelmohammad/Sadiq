// SADIQ - Contracts Guide

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");

  const opened = navLinks.classList.contains("show");

  menuToggle.textContent = opened ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", opened);
});

// Current Year
document.getElementById("currentYear").textContent = new Date().getFullYear();

// Search and Filters
const searchInput = document.getElementById("contractSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const contractCards = document.querySelectorAll(".contract-card");
const noResults = document.getElementById("noResults");

let activeFilter = "all";

function filterContracts() {
  const searchValue = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  contractCards.forEach(function (card) {
    const category = card.dataset.category;
    const searchText = card.dataset.search.toLowerCase();
    const title = card.querySelector("h3").textContent.toLowerCase();

    const matchesCategory = activeFilter === "all" || category === activeFilter;

    const matchesSearch =
      searchText.includes(searchValue) || title.includes(searchValue);

    const visible = matchesCategory && matchesSearch;

    card.hidden = !visible;

    if (visible) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterContracts);

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");
    activeFilter = button.dataset.filter;

    filterContracts();
  });
});

// Contract Details
const contractDetails = {
  work: {
    icon: "💼",
    category: "عقود العمل",
    title: "عقد العمل",
    description:
      "ينظم عقد العمل العلاقة بين العامل وصاحب العمل، ويحدد طبيعة العمل والأجر والحقوق والالتزامات وفق الأنظمة ذات الصلة.",
    points: [
      "تحديد المسمى الوظيفي ومكان العمل.",
      "توضيح الأجر والبدلات والمزايا.",
      "تحديد مدة العقد وفترة التجربة إن وجدت.",
      "توضيح ساعات العمل والإجازات.",
      "تحديد أحكام انتهاء العلاقة التعاقدية.",
    ],
  },
  rent: {
    icon: "🏠",
    category: "العقود العقارية",
    title: "عقد الإيجار",
    description:
      "ينظم عقد الإيجار الانتفاع بالعقار مقابل أجرة، ويحدد التزامات المؤجر والمستأجر.",
    points: [
      "تحديد العقار ووصفه بدقة.",
      "تحديد قيمة الإيجار ومواعيد السداد.",
      "تحديد مدة العقد والتجديد.",
      "توضيح مسؤوليات الصيانة.",
      "تحديد شروط الإخلاء وإنهاء العقد.",
    ],
  },
  commercial: {
    icon: "🏢",
    category: "العقود التجارية",
    title: "العقد التجاري",
    description:
      "ينظم العقد التجاري التعاملات والالتزامات بين الأطراف في الأنشطة التجارية.",
    points: [
      "تحديد أطراف العقد وصفاتهم.",
      "تحديد موضوع التعامل التجاري.",
      "توضيح الأسعار وطريقة الدفع.",
      "تحديد مواعيد التنفيذ والتسليم.",
      "توضيح المسؤولية والتعويض وتسوية النزاعات.",
    ],
  },
  service: {
    icon: "🛠️",
    category: "عقود الخدمات",
    title: "عقد تقديم الخدمات",
    description: "يحدد نطاق الخدمة ومخرجاتها ومدة تنفيذها والمقابل المالي.",
    points: [
      "وصف الخدمة والمخرجات المطلوبة.",
      "تحديد الجدول الزمني للتنفيذ.",
      "تحديد المقابل المالي.",
      "توضيح معايير قبول العمل.",
      "تحديد مسؤوليات الطرفين.",
    ],
  },
  partnership: {
    icon: "🤝",
    category: "العقود التجارية",
    title: "عقد الشراكة",
    description:
      "يوضح العلاقة بين الشركاء ومساهماتهم وإدارة المشروع وتوزيع الأرباح والخسائر.",
    points: [
      "تحديد مساهمة كل شريك.",
      "توضيح نسب الملكية.",
      "تحديد صلاحيات الإدارة.",
      "توضيح توزيع الأرباح والخسائر.",
      "تحديد آلية الانسحاب أو إنهاء الشراكة.",
    ],
  },
  sale: {
    icon: "🛒",
    category: "العقود التجارية",
    title: "عقد البيع",
    description:
      "ينظم بيع شيء أو منتج مقابل ثمن، ويحدد التزامات البائع والمشتري.",
    points: [
      "تحديد المبيع ومواصفاته.",
      "تحديد الثمن وطريقة الدفع.",
      "توضيح التسليم والاستلام.",
      "تحديد الضمان والمسؤولية عن العيوب.",
      "تحديد آلية معالجة الإخلال بالاتفاق.",
    ],
  },
};

const modal = document.getElementById("contractModal");
const closeModal = document.getElementById("closeModal");

function openContractDetails(type) {
  const data = contractDetails[type];

  if (!data) return;

  document.getElementById("modalIcon").textContent = data.icon;
  document.getElementById("modalCategory").textContent = data.category;
  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalDescription").textContent = data.description;

  const pointsList = document.getElementById("modalPoints");
  pointsList.innerHTML = "";

  data.points.forEach(function (point) {
    const li = document.createElement("li");
    li.textContent = point;
    pointsList.appendChild(li);
  });

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  closeModal.focus();
}

function hideModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".details-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    openContractDetails(button.dataset.contract);
  });
});

closeModal.addEventListener("click", hideModal);

modal.addEventListener("click", function (event) {
  if (event.target === modal) hideModal();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !modal.hidden) hideModal();
});

console.log("SADIQ Contracts Guide Loaded");
