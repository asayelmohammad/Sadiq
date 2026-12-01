// SADIQ FAQ Page

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");
  const opened = navLinks.classList.contains("show");
  menuToggle.textContent = opened ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", opened);
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

// Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {
  const question = item.querySelector(".faq-question");
  const icon = item.querySelector(".faq-icon");

  question.addEventListener("click", function () {
    const isOpen = item.classList.contains("open");

    faqItems.forEach(function (otherItem) {
      otherItem.classList.remove("open");
      otherItem
        .querySelector(".faq-question")
        .setAttribute("aria-expanded", "false");
      otherItem.querySelector(".faq-icon").textContent = "+";
    });

    if (!isOpen) {
      item.classList.add("open");
      question.setAttribute("aria-expanded", "true");
      icon.textContent = "−";
    }
  });
});

// Search and Category Filter
const faqSearch = document.getElementById("faqSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterFAQs() {
  const query = faqSearch.value.trim().toLowerCase();
  let count = 0;

  faqItems.forEach(function (item) {
    const category = item.dataset.category;
    const text = item.textContent.toLowerCase();

    const categoryMatch =
      selectedCategory === "all" || category === selectedCategory;

    const searchMatch = text.includes(query);

    const visible = categoryMatch && searchMatch;

    item.hidden = !visible;

    if (!visible) {
      item.classList.remove("open");
      item
        .querySelector(".faq-question")
        .setAttribute("aria-expanded", "false");
      item.querySelector(".faq-icon").textContent = "+";
    }

    if (visible) count++;
  });

  noResults.hidden = count > 0;
}

faqSearch.addEventListener("input", filterFAQs);

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    selectedCategory = button.dataset.category;
    filterFAQs();
  });
});

console.log("SADIQ FAQ Page Loaded");
