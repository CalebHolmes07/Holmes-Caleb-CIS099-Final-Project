
// DARK MODE TOGGLE

const themeToggle = document.getElementById("themeToggle");

// Load the saved theme
const savedTheme = localStorage.getItem("websiteTheme");

if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "Light Mode";
    themeToggle.setAttribute("aria-pressed", "true");
}

// Change the theme when the button is clicked
themeToggle.addEventListener("click", function() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("websiteTheme", "light");
        themeToggle.textContent = "Dark Mode";
        themeToggle.setAttribute("aria-pressed", "false");

    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("websiteTheme", "dark");
        themeToggle.textContent = "Light Mode";
        themeToggle.setAttribute("aria-pressed", "true");
    }
});


// CROP PROFIT CALCULATOR
const crops = [
    // SPRING CROPS
    {
        name: "Parsnip",
        season: "Spring",
        seedCost: 20,
        sellPrice: 35,
        harvestYield: 1
    },
    {
        name: "Potato",
        season: "Spring",
        seedCost: 50,
        sellPrice: 80,
        harvestYield: 1
    },
    {
        name: "Cauliflower",
        season: "Spring",
        seedCost: 80,
        sellPrice: 175,
        harvestYield: 1
    },
    {
        name: "Strawberry",
        season: "Spring",
        seedCost: 100,
        sellPrice: 120,
        harvestYield: 1
    },

    // SUMMER CROPS
    {
        name: "Corn",
        season: "Summer",
        seedCost: 150,
        sellPrice: 50,
        harvestYield: 1
    },
    {
        name: "Melon",
        season: "Summer",
        seedCost: 80,
        sellPrice: 250,
        harvestYield: 1
    },
    {
        name: "Starfruit",
        season: "Summer",
        seedCost: 400,
        sellPrice: 750,
        harvestYield: 1
    },

    // FALL CROPS
    {
        name: "Cranberry",
        season: "Fall",
        seedCost: 240,
        sellPrice: 75,
        harvestYield: 2
    },
    {
        name: "Pumpkin",
        season: "Fall",
        seedCost: 100,
        sellPrice: 320,
        harvestYield: 1
    }
];

// Find calculator elements
const cropSelect = document.getElementById("cropSelect");
const profitForm = document.getElementById("profitForm");
const cropQuantity = document.getElementById("cropQuantity");
const calculatorResult = document.getElementById("calculatorResult");

// Only run calculator code on the farming page
if (cropSelect && profitForm) {

    // Add crops to the dropdown using a loop
    for (let i = 0; i < crops.length; i++) {

        const option = document.createElement("option");

        option.value = crops[i].name;
        option.textContent =
            crops[i].name + " (" + crops[i].season + ")";

        cropSelect.appendChild(option);
    }

    // Calculate profit when the form is submitted
    profitForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const selectedCrop = cropSelect.value;
        const quantity = Number(cropQuantity.value);

        // Validate the user's input
        if (selectedCrop === "") {
            calculatorResult.textContent =
                "Please select a crop.";

            return;
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            calculatorResult.textContent =
                "Please enter a whole number greater than zero.";

            return;
        }

        // Find the selected crop in the array
        let cropFound = null;

        for (let i = 0; i < crops.length; i++) {

            if (crops[i].name === selectedCrop) {
                cropFound = crops[i];
                break;
            }
        }

        if (cropFound === null) {
            calculatorResult.textContent =
                "Crop information could not be found.";

            return;
        }

        // Perform the calculations
        const totalSeedCost = cropFound.seedCost * quantity;

        const totalRevenue = cropFound.sellPrice * cropFound.harvestYield * quantity;

        const totalProfit = totalRevenue - totalSeedCost;

        // Display the results
        calculatorResult.textContent =
            "Crop: " + cropFound.name +
            "\nSeason: " + cropFound.season +
            "\nQuantity: " + quantity +
            "\nTotal Seed Cost: " + totalSeedCost + "g" +
            "\nTotal Selling Revenue: " + totalRevenue + "g" +
            "\nEstimated Profit: " + totalProfit + "g";
    });
}
