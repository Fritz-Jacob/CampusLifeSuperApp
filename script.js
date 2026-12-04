// Wait until the HTML page is loaded
document.addEventListener("DOMContentLoaded", function () {

    // Events Page
    setupFilter("eventSearch", "eventCategory", ".event-item", "noEvents");

    // Campus Map Page
    setupFilter("buildingSearch", "buildingCategory", ".building-item", "noBuildings");

    // Resources Page
    setupFilter("resourceSearch", "resourceCategory", ".resource-item", "noResources");

    // Dining Page
    const mealFilter = document.getElementById("mealFilter");
    const meals = document.querySelectorAll(".meal-item");

    if (mealFilter) {
        mealFilter.addEventListener("change", function () {

            const selectedMeal = mealFilter.value;

            meals.forEach(function (meal) {

                const matchesMeal =
                    selectedMeal === "all" ||
                    meal.dataset.meal === selectedMeal;

                meal.classList.toggle("d-none", !matchesMeal);

            });
        });
    }

});

// Reusable Search and Category Filter Function
function setupFilter(searchId, categoryId, itemSelector, noResultsId) {

    const search = document.getElementById(searchId);
    const category = document.getElementById(categoryId);
    const items = document.querySelectorAll(itemSelector);
    const noResults = document.getElementById(noResultsId);

    // Prevent errors on other pages
    if (!search || !category) {
        return;
    }

    function filterItems() {

        const searchText = search.value.toLowerCase().trim();
        const selectedCategory = category.value;

        let visibleCount = 0;

        items.forEach(function (item) {

            const itemText = item.textContent.toLowerCase();

            const matchesSearch = itemText.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                item.dataset.category === selectedCategory;

            const isVisible = matchesSearch && matchesCategory;

            item.classList.toggle("d-none", !isVisible);

            if (isVisible) {
                visibleCount++;
            }

        });

        // Display message if no results are found
        if (noResults) {
            noResults.classList.toggle("d-none", visibleCount !== 0);
        }

    }

    // Filter whenever the user types or changes the category
    search.addEventListener("input", filterItems);
    category.addEventListener("change", filterItems);

    filterItems();

}