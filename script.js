const filterButtons = document.querySelectorAll(".filter-button");
const bookCards = document.querySelectorAll(".book-card");
const searchInput = document.querySelector("#book-search");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const currentYear = document.querySelector("#current-year");

let activeFilter = "all";

function updateBooks() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    let visibleBooks = 0;

    bookCards.forEach((card) => {
        const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
        const matchesSearch = card.dataset.search.includes(searchTerm);
        const isVisible = matchesFilter && matchesSearch;

        card.hidden = !isVisible;
        if (isVisible) visibleBooks += 1;
    });

    resultsCount.textContent = `Showing ${visibleBooks} ${visibleBooks === 1 ? "puzzle pick" : "puzzle picks"}`;
    emptyState.hidden = visibleBooks > 0;
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            const isActive = filterButton === button;
            filterButton.classList.toggle("is-active", isActive);
            filterButton.setAttribute("aria-pressed", String(isActive));
        });

        updateBooks();
    });
});

searchInput.addEventListener("input", updateBooks);
currentYear.textContent = new Date().getFullYear();
updateBooks();
