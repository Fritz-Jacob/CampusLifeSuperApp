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

// Campus Weather API
async function loadWeather() {

    const weatherTemp = document.getElementById("weatherTemp");

    // Only run on the Home page
    if (!weatherTemp) {
        return;
    }

    const apiUrl =
        "https://api.open-meteo.com/v1/forecast" +
        "?latitude=39.73" +
        "&longitude=-90.25" +
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m" +
        "&temperature_unit=fahrenheit" +
        "&wind_speed_unit=mph" +
        "&timezone=America%2FChicago";

    try {

        // Request weather data from the API
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Unable to retrieve weather data");
        }

        // Convert the response into JavaScript data
        const data = await response.json();

        const weather = data.current;

        // Display the weather information
        weatherTemp.textContent =
            Math.round(weather.temperature_2m) + "°F";

        document.getElementById("weatherFeelsLike").textContent =
            "Feels Like: " + Math.round(weather.apparent_temperature) + "°F";

        document.getElementById("weatherWind").textContent =
            "Wind Speed: " + weather.wind_speed_10m + " mph";

        document.getElementById("weatherHumidity").textContent =
            "Humidity: " + weather.relative_humidity_2m + "%";

    } catch (error) {

        weatherTemp.textContent = "Weather currently unavailable.";

        console.error("Weather API Error:", error);

    }

}

// Load weather when the page opens
document.addEventListener("DOMContentLoaded", loadWeather);