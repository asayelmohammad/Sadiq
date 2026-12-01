// ==============================
// Elements
// ==============================

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

const categoryButtons = document.querySelectorAll(".category-btn");
const termCards = document.querySelectorAll(".term-card");

const termsCount = document.getElementById("termsCount");
const noResults = document.getElementById("noResults");
const termsGrid = document.getElementById("termsGrid");

const resetSearch = document.getElementById("resetSearch");

// ==============================
// Current Filter
// ==============================

let selectedCategory = "all";

// ==============================
// Update Terms
// ==============================

function filterTerms() {
  const searchValue = searchInput.value.trim().toLowerCase();

  let visibleCount = 0;

  termCards.forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const description = card.querySelector("p").textContent.toLowerCase();
    const example = card
      .querySelector(".term-example")
      .textContent.toLowerCase();

    const category = card.dataset.category;

    const matchesSearch =
      title.includes(searchValue) ||
      description.includes(searchValue) ||
      example.includes(searchValue);

    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;

    if (matchesSearch && matchesCategory) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  // Update Count

  termsCount.textContent = visibleCount;

  // Show Empty Message

  if (visibleCount === 0) {
    noResults.classList.add("show");
    termsGrid.style.display = "none";
  } else {
    noResults.classList.remove("show");
    termsGrid.style.display = "grid";
  }
}

// ==============================
// Search Events
// ==============================

searchInput.addEventListener("input", filterTerms);

searchButton.addEventListener("click", filterTerms);

searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    filterTerms();
  }
});

// ==============================
// Category Filtering
// ==============================

categoryButtons.forEach((button) => {
  button.addEventListener("click", function () {
    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    this.classList.add("active");

    selectedCategory = this.dataset.category;

    filterTerms();
  });
});

// ==============================
// Reset Search
// ==============================

resetSearch.addEventListener("click", function () {
  searchInput.value = "";

  selectedCategory = "all";

  categoryButtons.forEach((button) => {
    button.classList.remove("active");
  });

  document.querySelector('[data-category="all"]').classList.add("active");

  filterTerms();
});

// ==============================
// Initial Count
// ==============================

filterTerms();
