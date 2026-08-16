/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

const loading = document.getElementById("app-loading-overlay");
const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav ul li a");
const recipesGrid = document.getElementById("recipes-grid");
const mealDetails = document.getElementById("meal-details");
const allRecipesSection = document.getElementById("all-recipes-section");
const mealCategoriesSection = document.getElementById(
  "meal-categories-section",
);
const searchFiltersSection = document.getElementById("search-filters-section");
const mealCategory = document.getElementById("mealCategory");
const mealArea = document.getElementById("mealArea");
const mealName = document.getElementById("mealName");
const heroServings = document.getElementById("hero-servings");
const heroCalories = document.getElementById("hero-calories");
const backToMealsBtn = document.getElementById("back-to-meals-btn");
const logMealBtn = document.getElementById("log-meal-btn");
const logMealModal = document.getElementById("log-meal-modal");
const increaseServings = document.getElementById("increase-servings");
const mealServings = document.getElementById("meal-servings");
const decreaseServings = document.getElementById("decrease-servings");
const logMealName = document.getElementById("logMealName");
const modalCalories = document.getElementById("modal-calories");
const modalProtein = document.getElementById("modal-protein");
const modalCarbs = document.getElementById("modal-carbs");
const modalFat = document.getElementById("modal-fat");
const ingrendientsFood = document.getElementById("ingrendientsFood");
const instructionFood = document.getElementById("instructionFood");
const videoMeal = document.getElementById("videoMeal");
const CaloriesPerServing = document.getElementById("CaloriesPerServing");
const totalCalorie = document.getElementById("totalCalorie");

const perceProtein = document.getElementById("perceProtein");
const proteinNumber = document.getElementById("proteinNumber");
const carbsNumber = document.getElementById("carbsNumber");
const parceCarbs = document.getElementById("parceCarbs");
const fatNumber = document.getElementById("fatNumber");
const parceFat = document.getElementById("parceFat");
const fiberNumber = document.getElementById("fiberNumber");
const parceFiber = document.getElementById("parceFiber");
const sugarNumber = document.getElementById("sugarNumber");
const parceSugar = document.getElementById("parceSugar");
const satFatNumber = document.getElementById("satFatNumber");
const parceSatFat = document.getElementById("parceSatFat");
const cholesNumber = document.getElementById("cholesNumber");
const sodiumNumber = document.getElementById("sodiumNumber");
const gridViewBtn = document.getElementById("grid-view-btn");
const listViewBtn = document.getElementById("list-view-btn");
const categoriesGrid = document.getElementById("categories-grid");
const recipesCount = document.getElementById("recipes-count");
const btnArea = document.getElementById("btnArea");
const searchInput = document.getElementById("search-input");
const confirmLogMeal = document.getElementById("confirm-log-meal");
const foodlogDate = document.getElementById("foodlog-date");

// prograss
// Calories
const caloriesSaveMeal = document.getElementById("caloriesSaveMeal");
const caloriesParcentSave = document.getElementById("caloriesParcentSave");
const caloriesNumberSavee = document.getElementById("caloriesNumberSave");
// protein
const proteinSaveMeal = document.getElementById("proteinSaveMeal");
const proteinParcentSave = document.getElementById("proteinParcentSave");
const proteinNumberSave = document.getElementById("proteinNumberSave");
// carbs
const carbsSaveMeal = document.getElementById("carbsSaveMeal");
const carbsParcentSave = document.getElementById("carbsParcentSave");
const carbsNumberSave = document.getElementById("carbsNumberSave");
// Fat
const fatSaveMeal = document.getElementById("fatSaveMeal");
const fatParcentSave = document.getElementById("fatParcentSave");
const fatNumberSave = document.getElementById("fatNumberSave");
const loggedItemsList = document.getElementById("logged-items-list");
const clearFoodlog = document.getElementById("clear-foodlog");

const weeklyChart = document.getElementById("weekly-chart");
const headerMenuBtn = document.getElementById("header-menu-btn");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const sidebar = document.getElementById("sidebar");
const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
const productCategories = document.getElementById("product-categories");
const productsGrid = document.getElementById("products-grid");
const productDetailModal = document.getElementById("product-detail-modal");
const closeProductModal = document.querySelector(".close-product-modal");
const closeProductSecond = document.querySelector(
  ".close-product-modal-second",
);
const imgModal = document.getElementById("imgModal");
const productName = document.getElementById("productName");
const brandName = document.getElementById("brandName");
const nutriScoreProduct = document.getElementById("nutriScoreProduct");
const statusProduct = document.getElementById("statusProduct");
const productSearchInput = document.getElementById("product-search-input");
const searchProductBtn = document.getElementById("search-product-btn");
const lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
const barcodeInput = document.getElementById("barcode-input");
const productsCount = document.getElementById("products-count");
const nutriScoreFilter = document.querySelectorAll(".nutri-score-filter");
const calorieModalScan = document.getElementById("calorieModalScan");
const proteinModalScan = document.getElementById("proteinModalScan");
const carbModalScan = document.getElementById("carbModalScan");
const fatModalScan = document.getElementById("fatModalScan");
const sugarModalScan = document.getElementById("sugarModalScan");
const proteinProgressScan = document.getElementById("proteinProgressScan");
const carbProgressScan = document.getElementById("carbProgressScan");
const fatProgressScan = document.getElementById("fatProgressScan");
const sugarProgressScan = document.getElementById("sugarProgressScan");
const fiberModalScan = document.getElementById("fiberModalScan");
const saturModalScan = document.getElementById("saturModalScan");
const productScanIng = document.getElementById("productScanIng");
const allergensContainer = document.getElementById("allergensContainer");
let recipeCards;

// Show Layer And Responsive

headerMenuBtn.addEventListener("click", function () {
  sidebarOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
  sidebar.classList.add("open");
});

sidebarCloseBtn.addEventListener("click", function () {
  sidebarOverlay.classList.remove("active");
  sidebar.classList.remove("open");
  document.body.style.overflow = "visible";
});

function hideAllSections() {
  sections.forEach((section) => {
    section.classList.add("hidden");
  });
}

function showSections(sectionIndexes) {
  sectionIndexes.forEach((index) => {
    sections[index].classList.remove("hidden");
  });
}

function previewSections() {
  hideAllSections();

  showSections([0, 1, 2]);

  removeActiveLinks();
  addActiveLinks(0);

  handleNavigation(0, [0, 1, 2]);
  handleNavigation(1, [4]);

  handleNavigation(2, [5]);
}

previewSections();

function removeActiveLinks() {
  for (let i = 0; i < links.length; i++) {
    links[i].classList.replace("bg-emerald-50", "hover:bg-gray-50");
    links[i].classList.replace("text-emerald-700", "text-gray-600");
  }
}

function addActiveLinks(index) {
  links[index].classList.replace("hover:bg-gray-50", "bg-emerald-50");
  links[index].classList.replace("text-gray-600", "text-emerald-700");
}

function handleNavigation(linkIndex, sectionIndexes) {
  links[linkIndex].addEventListener("click", function (e) {
    e.preventDefault();

    hideAllSections();
    showSections(sectionIndexes);
    removeActiveLinks();
    addActiveLinks(linkIndex);
  });
}

let today = new Date();
today.toLocaleDateString("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
});

foodlogDate.innerHTML = today.toLocaleDateString("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
});

// Get All Meal
async function getAllMeal(
  value = "Chicken",
  type = "category",
  isInitial = false,
) {
  try {
    recipesGrid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center py-16">
        <i class="fa-solid fa-spinner fa-spin text-3xl text-emerald-600 mb-3"></i>
        <p class="text-sm text-gray-500">Loading recipes...</p>
      </div>
    `;

    let url;

    if (isInitial) {
      url = `https://nutriplan-api.vercel.app/api/meals/search?q=${value.toLowerCase()}&page=1&limit=25`;
    } else if (type === "category") {
      url = `https://nutriplan-api.vercel.app/api/meals/filter?category=${value}&page=1&limit=25`;
    } else if (type === "area") {
      url = `https://nutriplan-api.vercel.app/api/meals/filter?area=${value}&page=1&limit=25`;
    }

    const req = await fetch(url);
    const resp = await req.json();

    const allMeal = resp.results;

    if (isInitial) {
      recipesCount.innerHTML = `Showing ${allMeal.length} recipes for "${value}"`;
    } else {
      recipesCount.innerHTML = `Showing ${allMeal.length} recipes`;
    }

    let mealBox = "";

    for (let i = 0; i < allMeal.length; i++) {
      mealBox += `
        <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${allMeal[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src=${allMeal[i].thumbnail}
                  alt="${allMeal[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                   <i class="mr-1 text-emerald-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-tag" data-prefix="fas" data-icon="tag" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M32.5 96l0 149.5c0 17 6.7 33.3 18.7 45.3l192 192c25 25 65.5 25 90.5 0L483.2 333.3c25-25 25-65.5 0-90.5l-192-192C279.2 38.7 263 32 246 32L96.5 32c-35.3 0-64 28.7-64 64zm112 16a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>
                    ${allMeal[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-lg ${
                      allMeal[i].area === null ? "hidden" : ""
                    }"
                  >
                  <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                     ${allMeal[i].area ?? ""}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${allMeal[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${allMeal[i].instructions[0]}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${allMeal[i].category}
                  </span>
                  <span class="font-semibold text-gray-500 ${
                    allMeal[i].area === null ? "International" : ""
                  }">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${allMeal[i].area ?? "International"}
                  </span>
                </div>
              </div>
            </div>
        
        `;
    }
    recipesGrid.innerHTML = mealBox;
    if (allMeal.length === 0) {
      recipesGrid.innerHTML = `
        <div class="flex flex-col items-center justify-center py-12 text-center">
            <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <i class="text-2xl text-gray-400" data-fa-i2svg=""><svg class="svg-inline--fa fa-magnifying-glass" data-prefix="fas" data-icon="magnifying-glass" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"></path></svg></i>
            </div>
            <p class="text-gray-500 text-lg">No recipes found. Try a different search term.</p>
        </div>
        `;
    }
    recipeCards = document.querySelectorAll(".recipe-card");

    for (let j = 0; j < recipeCards.length; j++) {
      recipeCards[j].addEventListener("click", function (e) {
        e.stopPropagation();

        const mealId = recipeCards[j].getAttribute("data-meal-id");

        const selectedMeal = allMeal.find((meal) => meal.id == mealId);

        getDescMeal(mealId);
        mealDetails.classList.remove("hidden");
        searchFiltersSection.classList.add("hidden");
        mealCategoriesSection.classList.add("hidden");
        allRecipesSection.classList.add("hidden");
      });
    }
  } catch (error) {
    console.error("Error fetching meals:", error);

    recipesGrid.innerHTML = `
      <div class="col-span-full text-center py-10">
        <p class="text-red-500 font-semibold">
          Failed to load recipes. Please try again.
        </p>
      </div>
    `;
  }
}
loading.classList.remove("loading");
getAllMeal("Chicken", "category", true).finally(() => {
  setTimeout(() => {
    loading.classList.add("loading");
  }, 3000);
});

let meal;

// Get Desc Meal

async function getDescMeal(specialMealId) {
  try {
    let resp = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/${specialMealId}`,
    );

    let req = await resp.json();

    meal = req.result;

    analyzeNutrition(meal);

    logMealBtn.setAttribute("data-meal-id", meal.id);

    mealDetails.querySelector("img").setAttribute("src", meal.thumbnail);
    mealDetails.querySelector("img").setAttribute("alt", meal.name);
    mealCategory.innerHTML = meal.category;
    if (meal.area !== null) {
      mealArea.innerHTML = meal.area;
    } else {
      mealArea.classList.add("hidden");
    }
    mealName.innerHTML = meal.name;

    let instructionBox = "";

    for (let k = 0; k < meal.instructions.length; k++) {
      instructionBox += `
    <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
      <div
        class="w-10 h-10 rounded-full bg-emerald-600 text-white
        flex items-center justify-center font-bold shrink-0"
      >
        ${k + 1}
      </div>

      <p class="text-gray-700 leading-relaxed pt-2">
        ${meal.instructions[k]}
      </p>
    </div>
  `;
    }

    instructionFood.innerHTML = instructionBox;
  } catch (error) {
    console.error("Error fetching meal details:", error);

    mealName.innerHTML = "Failed to load meal";
  }
}

let mealDetail;

// Get analyzeNutrition

async function analyzeNutrition(mealData) {
  try {
    ingrendientsFood.innerHTML = `
  <div class="flex flex-row text-center justify-center items-center w-full py-8 gap-3">
     <i class="fa-solid fa-spinner fa-spin-pulse fa-spin-reverse"></i>

    <span class="text-sm text-gray-500">
      Calculating ingredients...
    </span>
  </div>
`;
    logMealBtn.innerHTML = `
  <span class="flex items-center justify-center gap-2">
    <i class="fa-solid fa-spinner fa-spin text-gray-900"></i>
    <span class="text-gray-900 font-bold">Calculating...</span>
  </span>
`;

    logMealBtn.innerHTML = `
      <span class="flex items-center justify-center gap-2">
        <i class="fa-solid fa-spinner fa-spin text-gray-900"></i>
        <span class="text-gray-900 font-bold">Calculating...</span>
      </span>
    `;

    logMealBtn.classList.remove(
      "bg-blue-600",
      "hover:bg-blue-700",
      "text-white",
    );

    logMealBtn.classList.add(
      "bg-gray-300",
      "text-gray-900",
      "border",
      "border-gray-400",
      "cursor-not-allowed",
    );

    logMealBtn.disabled = true;

    document.getElementById("loadingNitroin").classList.remove("hidden");
    document
      .getElementById("nutrition-facts-container")
      .classList.add("hidden");
    const ingredients = mealData.ingredients.map(
      (item) => `${item.measure} ${item.ingredient}`,
    );

    heroCalories.innerHTML = "Calculating...";

    const response = await fetch(
      "https://nutriplan-api.vercel.app/api/nutrition/analyze",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "EkjxuXjLpSNif9gpCxec3fnZRLantCUQPgkVi5jH",
        },
        body: JSON.stringify({
          recipeName: mealData.name,
          ingredients: ingredients,
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    mealDetail = await response.json();

    console.log("Nutrition Result:", mealDetail);
    heroServings.innerHTML = `${mealDetail.data.servings} servings`;

    heroCalories.innerHTML = `${Math.round(
      mealDetail.data.perServing.calories,
    )} cal/serving`;
    document.getElementById("countItemIngredient").innerHTML =
      `${mealDetail.data.ingredients.length} items`;

    logMealBtn.innerHTML = `
      <span class="flex items-center justify-center gap-2">
        <i class="fa-solid fa-utensils"></i>
        <span>Log This Meal</span>
      </span>
    `;

    logMealBtn.classList.remove(
      "bg-gray-300",
      "text-gray-900",
      "border-gray-400",
      "cursor-not-allowed",
    );

    logMealBtn.classList.add("bg-blue-600", "hover:bg-blue-700", "text-white");

    logMealBtn.disabled = false;

    document.getElementById("loadingNitroin").classList.add("hidden");
    document
      .getElementById("nutrition-facts-container")
      .classList.remove("hidden");

    let ingredientBox = "";

    for (let i = 0; i < mealDetail.data.ingredients.length; i++) {
      ingredientBox += `
                <div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${mealDetail.data.ingredients[i].original}</span> 
                      
                    </span>
                  </div>
        `;
    }

    ingrendientsFood.innerHTML = ingredientBox;

    if (meal.youtube) {
      try {
        const videoId = new URL(meal.youtube).searchParams.get("v");

        if (videoId) {
          videoMeal.querySelector("iframe").src =
            `https://www.youtube.com/embed/${videoId}`;

          document.getElementById("videoSection").classList.remove("hidden");
        } else {
          document.getElementById("videoSection").classList.add("hidden");
        }
      } catch (error) {
        document.getElementById("videoSection").classList.add("hidden");
      }
    } else {
      document.getElementById("videoSection").classList.add("hidden");
    }

    CaloriesPerServing.innerHTML = `${Math.round(
      mealDetail.data.perServing.calories,
    )}`;
    totalCalorie.innerHTML = `Total:${mealDetail.data.totals.calories} cal`;

    const protein = mealDetail.data.perServing.protein;
    const carbs = mealDetail.data.perServing.carbs;
    const fat = mealDetail.data.perServing.fat;
    const fiber = mealDetail.data.perServing.fiber;
    const sugar = mealDetail.data.perServing.sugar;
    const saturatedFat = mealDetail.data.perServing.saturatedFat;

    const max = Math.max(protein, carbs, fat, fiber, sugar, saturatedFat);

    const proteinPercent = (protein / max) * 100;
    const carbsPercent = (carbs / max) * 100;
    const fatPercent = (fat / max) * 100;
    const fiberPercent = (fiber / max) * 100;
    const sugarPercent = (sugar / max) * 100;
    const saturatedFatPercent = (saturatedFat / max) * 100;

    perceProtein.style.width = `${proteinPercent}%`;
    proteinNumber.innerHTML = `${protein}g`;
    parceCarbs.style.width = `${carbsPercent}%`;
    carbsNumber.innerHTML = `${carbs}g`;
    parceFat.style.width = `${fatPercent}%`;
    fatNumber.innerHTML = `${fat}g`;
    parceFiber.style.width = `${fiberPercent}%`;
    fiberNumber.innerHTML = `${fiber}g`;
    parceSugar.style.width = `${sugarPercent}%`;
    sugarNumber.innerHTML = `${sugar}g`;
    parceSatFat.style.width = `${saturatedFatPercent}%`;
    satFatNumber.innerHTML = `${saturatedFat}g`;

    cholesNumber.innerHTML = `${mealDetail.data.perServing.cholesterol}mg`;
    sodiumNumber.innerHTML = `${mealDetail.data.perServing.sodium}mg`;
  } catch (error) {
    console.error("Nutrition Error:", error);

    heroCalories.innerHTML = "Unable to calculate";
    heroServings.innerHTML = "--";
  }
}

backToMealsBtn.addEventListener("click", function () {
  mealDetails.classList.add("hidden");
  searchFiltersSection.classList.remove("hidden");
  mealCategoriesSection.classList.remove("hidden");
  allRecipesSection.classList.remove("hidden");
});

logMealBtn.addEventListener("click", function () {
  logMealModal.classList.remove("hidden");
  logMealModal.querySelector("img").setAttribute("src", meal.thumbnail);
  logMealName.innerHTML = meal.name;
  modalCalories.innerHTML = mealDetail.data.perServing.calories;
  modalProtein.innerHTML = mealDetail.data.perServing.protein;
  modalCarbs.innerHTML = `${mealDetail.data.perServing.carbs}g`;
  modalFat.innerHTML = `${mealDetail.data.perServing.fat}g`;
});

document
  .getElementById("cancel-log-meal")
  .addEventListener("click", function () {
    logMealModal.classList.add("hidden");
    mealServings.value = 1;
  });

increaseServings.addEventListener("click", function (e) {
  let currentValue = Number(mealServings.value);
  let maxValue = Number(mealServings.getAttribute("max"));

  if (currentValue < maxValue) {
    mealServings.value = currentValue + 1;
  }
});

decreaseServings.addEventListener("click", function () {
  const currentValue = Number(mealServings.value);
  const minValue = Number(mealServings.min);

  if (currentValue > minValue) {
    mealServings.value = currentValue - 0.5;
  }
});

listViewBtn.addEventListener("click", function () {
  recipesGrid.classList.replace("grid-cols-4", "grid-cols-2");
  recipesGrid.classList.replace("gap-5", "gap-4");

  this.classList.add("rounded-md", "bg-white", "shadow-sm");
  gridViewBtn.classList.remove("rounded-md", "bg-white", "shadow-sm");

  for (const mealCard of recipeCards) {
    mealCard.classList.add("flex", "flex-row", "h-40");

    const imageContainer = mealCard.children[0];

    imageContainer.classList.replace("h-48", "h-full");
    imageContainer.classList.add("w-48", "shrink-0");
  }
});

gridViewBtn.addEventListener("click", function () {
  recipesGrid.classList.replace("grid-cols-2", "grid-cols-4");
  recipesGrid.classList.replace("gap-4", "gap-5");

  this.classList.add("rounded-md", "bg-white", "shadow-sm");
  listViewBtn.classList.remove("rounded-md", "bg-white", "shadow-sm");

  for (const mealCard of recipeCards) {
    mealCard.classList.remove("flex", "flex-row", "h-40");

    const imageContainer = mealCard.children[0];

    imageContainer.classList.replace("h-full", "h-48");
    imageContainer.classList.remove("w-48", "shrink-0");
  }
});

async function getMealByCategorie() {
  try {
    let req = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/categories",
    );
    let resp = await req.json();

    let categoryMeal = resp.results;

    const category = {
      Beef: [
        "bg-gradient-to-br from-red-50 to-rose-50",
        "fa-drumstick-bite",
        "bg-gradient-to-br from-red-400 to-rose-500",
        "border-red-200",
        "hover:border-red-400",
      ],
      Chicken: [
        "bg-gradient-to-br from-amber-50 to-orange-50",
        "fa-drumstick-bite",
        "bg-gradient-to-br from-amber-400 to-orange-500",
        "border-amber-200",
        "hover:border-amber-400",
      ],
      Dessert: [
        "bg-gradient-to-br from-pink-50 to-rose-50",
        "fa-cake-candles",
        "bg-gradient-to-br from-pink-400 to-rose-500",
        "border-pink-200",
        "hover:border-pink-400",
      ],
      Lamb: [
        "bg-gradient-to-br from-orange-50 to-amber-50",
        "fa-drumstick-bite",
        "bg-gradient-to-br from-orange-400 to-amber-500",
        "border-orange-200",
        "hover:border-orange-400",
      ],
      Miscellaneous: [
        "bg-gradient-to-br from-green-50 to-emerald-50",
        "fa-bowl-rice",
        "bg-gradient-to-br from-slate-400 to-gray-500",
        "border-green-200",
        "hover:border-green-400",
      ],
      Pasta: [
        "bg-gradient-to-br from-yellow-50 to-amber-50",
        "fa-bowl-food",
        "bg-gradient-to-br from-yellow-400 to-amber-500",
        "border-yellow-200",
        "hover:border-yellow-400",
      ],
      Pork: [
        "bg-gradient-to-br from-red-50 to-pink-50",
        "fa-bacon",
        "bg-gradient-to-br from-red-400 to-pink-500",
        "border-pink-200",
        "hover:border-pink-400",
      ],
      Seafood: [
        "bg-gradient-to-br from-sky-50 to-blue-50",
        "fa-fish",
        "bg-gradient-to-br from-sky-400 to-blue-500",
        "border-cyan-200",
        "hover:border-cyan-400",
      ],
      Side: [
        "bg-gradient-to-br from-green-50 to-emerald-50",
        "fa-bowl-rice",
        "bg-gradient-to-br from-green-400 to-emerald-500",
        "border-green-200",
        "hover:border-green-400",
      ],
      Starter: [
        "bg-gradient-to-br from-cyan-50 to-teal-50",
        "fa-utensils",
        "bg-gradient-to-br from-cyan-400 to-teal-500",
        "border-cyan-200",
        "hover:border-cyan-400",
      ],
      Vegan: [
        "bg-gradient-to-br from-emerald-50 to-green-50",
        "fa-leaf",
        "bg-gradient-to-br from-emerald-400 to-green-500",
        "border-emerald-200",
        "hover:border-emerald-400",
      ],
      Vegetarian: [
        "bg-gradient-to-br from-lime-50 to-green-50",
        "fa-seedling",
        "bg-gradient-to-br from-lime-400 to-green-500",
        "border-lime-200",
        "hover:border-lime-400",
      ],
    };

    const defaultStyle = [
      "bg-gradient-to-br from-emerald-50 to-teal-50",
      "fa-utensils",
      "bg-gradient-to-br from-emerald-400 to-green-500",
      "border-emerald-200",
      "hover:border-emerald-400",
    ];

    let categoryBox = "";

    for (let i = 0; i < categoryMeal.length; i++) {
      const [bgCard, icon, iconBg, borderColor, borderHover] =
        category[categoryMeal[i].name] || defaultStyle;

      categoryBox += `
        <div
              class="category-card ${bgCard} rounded-xl p-3 border ${borderColor} ${borderHover} hover:shadow-md cursor-pointer transition-all group"
              data-category="${categoryMeal[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 ${iconBg} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid ${icon}"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categoryMeal[i].name}</h3>
                </div>
              </div>
            </div>
        `;
    }

    categoriesGrid.innerHTML = categoryBox;
    const categoryCard = document.querySelectorAll(".category-card");
    for (let j = 0; j < categoryCard.length; j++) {
      categoryCard[j].addEventListener("click", function () {
        const categoryName = categoryCard[j].getAttribute("data-category");

        getAllMeal(categoryName);
      });
    }
  } catch (error) {
    console.error("Error fetching categories:", error);
  }
}

getMealByCategorie();

async function getByArea() {
  try {
    recipesGrid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center py-16">
        <i class="fa-solid fa-spinner fa-spin text-3xl text-emerald-600 mb-3"></i>
        <p class="text-sm text-gray-500">Loading recipes...</p>
      </div>
    `;
    let req = await fetch("https://nutriplan-api.vercel.app/api/meals/areas");
    let resp = await req.json();

    let data = resp.results;

    let mealArea = "";

    mealArea += `
            <button
            data-area = "all"
              class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
            >
              All Cuisines
            </button>
  `;

    for (let i = 0; i < data.length; i++) {
      if (i === 8) {
        break;
      }
      mealArea += `
  <button
  data-area = ${data[i].name}
    class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
  >
    ${data[i].name}
  </button>
`;
    }

    btnArea.innerHTML = mealArea;
    let btnNameArea = btnArea.querySelectorAll("button");

    for (let j = 0; j < btnNameArea.length; j++) {
      btnNameArea[j].addEventListener("click", function () {
        for (let i = 0; i < btnNameArea.length; i++) {
          btnNameArea[i].classList.replace("bg-emerald-600", "bg-gray-100");

          btnNameArea[i].classList.replace("text-white", "text-gray-700");

          btnNameArea[i].classList.replace(
            "hover:bg-emerald-700",
            "hover:bg-gray-200",
          );
        }

        this.classList.replace("bg-gray-100", "bg-emerald-600");

        this.classList.replace("text-gray-700", "text-white");

        this.classList.replace("hover:bg-gray-200", "hover:bg-emerald-700");
        const areaName = this.getAttribute("data-area");

        if (areaName === "all") {
          getAllMeal("Chicken", "category", true);
        } else {
          getAllMeal(areaName, "area");
        }
      });
    }
  } catch (error) {
    console.error("Error fetching meal areas:", error);

    btnArea.innerHTML = `
    <p class="text-red-500 text-sm">
      Failed to load cuisines. Please try again.
    </p>
  `;
  }
}

getByArea();

searchInput.addEventListener("input", function () {
  const searchTerm = searchInput.value.trim();

  if (searchTerm === "") {
    getAllMeal("Chicken", "category", true);
    return;
  }

  getAllMeal(searchTerm, "category" || "area", true);
});

let list;

let currentCalories = 0;
let currentProtein = 0;
let currentCarbs = 0;
let currentFat = 0;

// LocalStrorage Saved

if (localStorage.getItem("listTotalNuitron")) {
  list = JSON.parse(localStorage.getItem("listTotalNuitron"));

  currentCalories = list[0];
  currentProtein = list[1];
  currentCarbs = list[2];
  currentFat = list[3];

  displaySavedProgress();
}

let listLoggedItem = [];

if (localStorage.getItem("loggedMeal")) {
  listLoggedItem = JSON.parse(localStorage.getItem("loggedMeal"));
  displayLoggedMeal();
}

confirmLogMeal.addEventListener("click", function () {
  const servings = Number(mealServings.value);
  // Calories
  currentCalories = updatePrograss(
    mealDetail.data.perServing.calories * servings,
    2000,
    caloriesSaveMeal,
    caloriesParcentSave,
    caloriesNumberSavee,
    "bg-emerald-500",
    "text-emerald-600",
    "kcal",
    currentCalories,
  );

  // Protein
  currentProtein = updatePrograss(
    mealDetail.data.perServing.protein * servings,
    50,
    proteinSaveMeal,
    proteinParcentSave,
    proteinNumberSave,
    "bg-blue-500",
    "text-blue-600",
    "g",
    currentProtein,
  );

  // Carbs
  currentCarbs = updatePrograss(
    mealDetail.data.perServing.carbs * servings,
    250,
    carbsSaveMeal,
    carbsParcentSave,
    carbsNumberSave,
    "bg-amber-500",
    "text-amber-600",
    "g",
    currentCarbs,
  );

  // Fat
  currentFat = updatePrograss(
    mealDetail.data.perServing.fat * servings,
    65,
    fatSaveMeal,
    fatParcentSave,
    fatNumberSave,
    "bg-purple-500",
    "text-purple-600",
    "g",
    currentFat,
  );

  list = [currentCalories, currentProtein, currentCarbs, currentFat];

  localStorage.setItem("listTotalNuitron", JSON.stringify(list));

  const now = new Date();

  const loggedMeal = {
    mealServe: `${servings} servings`,
    id: meal.id,
    mealSrc: meal.thumbnail,
    name: meal.name,
    calories: mealDetail.data.perServing.calories * servings,
    protein: mealDetail.data.perServing.protein * servings,
    carbs: mealDetail.data.perServing.carbs * servings,
    fat: mealDetail.data.perServing.fat * servings,
    time: new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    date: new Date().toISOString().split("T")[0],
  };

  listLoggedItem.push(loggedMeal);

  localStorage.setItem("loggedMeal", JSON.stringify(listLoggedItem));

  displayLoggedMeal();

  Swal.fire({
    icon: "success",
    title: "Meal Logged!",
    html: `
    <p>${meal.name} (${mealServings.value} serving) has been added to your daily log.</p>
    <strong style="color: #20b486;">+${currentCalories} calories</strong>
  `,
    showConfirmButton: false,
    timer: 3000,
  });

  logMealModal.classList.add("hidden");
  mealServings.value = 1;
});

function updatePrograss(
  currentValue,
  maxValue,
  typeSaveMeal,
  typeParcentSave,
  typeNumberSave,
  normalBg,
  normalText,
  unit,
  currentTotal,
) {
  currentTotal += Number(currentValue);

  const percent = Math.min(Math.floor((currentTotal / maxValue) * 100), 100);

  typeSaveMeal.innerHTML = `${percent}%`;

  typeParcentSave.style.width = `${percent}%`;

  typeNumberSave.innerHTML = `${currentTotal} ${unit}`;

  if (percent >= 100) {
    typeParcentSave.classList.remove(normalBg);
    typeParcentSave.classList.add("bg-red-500");

    typeSaveMeal.classList.remove(normalText);
    typeSaveMeal.classList.add("text-red-500");
  }

  return currentTotal;
}

function displaySavedProgress() {
  // Calories
  const caloriesPercent = Math.min(
    Math.floor((currentCalories / 2000) * 100),
    100,
  );

  caloriesSaveMeal.innerHTML = `${caloriesPercent}%`;
  caloriesParcentSave.style.width = `${caloriesPercent}%`;
  caloriesNumberSavee.innerHTML = `${currentCalories} kcal`;

  // Protein
  const proteinPercent = Math.min(Math.floor((currentProtein / 50) * 100), 100);

  proteinSaveMeal.innerHTML = `${proteinPercent}%`;
  proteinParcentSave.style.width = `${proteinPercent}%`;
  proteinNumberSave.innerHTML = `${currentProtein} g`;

  // Carbs
  const carbsPercent = Math.min(Math.floor((currentCarbs / 250) * 100), 100);

  carbsSaveMeal.innerHTML = `${carbsPercent}%`;
  carbsParcentSave.style.width = `${carbsPercent}%`;
  carbsNumberSave.innerHTML = `${currentCarbs} g`;

  // Fat
  const fatPercent = Math.min(Math.floor((currentFat / 65) * 100), 100);

  fatSaveMeal.innerHTML = `${fatPercent}%`;
  fatParcentSave.style.width = `${fatPercent}%`;
  fatNumberSave.innerHTML = `${currentFat} g`;
}

function displayLoggedMeal() {
  loggedItemsList.innerHTML = "";

  if (listLoggedItem.length === 0) {
    clearFoodlog.style.display = "none";
    loggedItemsList.innerHTML = `
    <div class="text-center py-12">
                  <div
                    class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <i class="text-3xl text-gray-300" data-fa-i2svg=""
                      ><svg
                        class="svg-inline--fa fa-utensils"
                        data-prefix="fas"
                        data-icon="utensils"
                        role="img"
                        viewBox="0 0 512 512"
                        aria-hidden="true"
                        data-fa-i2svg=""
                      >
                        <path
                          fill="currentColor"
                          d="M63.9 14.4C63.1 6.2 56.2 0 48 0s-15.1 6.2-16 14.3L17.9 149.7c-1.3 6-1.9 12.1-1.9 18.2 0 45.9 35.1 83.6 80 87.7L96 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-224.4c44.9-4.1 80-41.8 80-87.7 0-6.1-.6-12.2-1.9-18.2L223.9 14.3C223.1 6.2 216.2 0 208 0s-15.1 6.2-15.9 14.4L178.5 149.9c-.6 5.7-5.4 10.1-11.1 10.1-5.8 0-10.6-4.4-11.2-10.2L143.9 14.6C143.2 6.3 136.3 0 128 0s-15.2 6.3-15.9 14.6L99.8 149.8c-.5 5.8-5.4 10.2-11.2 10.2-5.8 0-10.6-4.4-11.1-10.1L63.9 14.4zM448 0C432 0 320 32 320 176l0 112c0 35.3 28.7 64 64 64l32 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-448c0-17.7-14.3-32-32-32z"
                        ></path></svg
                    ></i>
                  </div>
                  <p class="text-gray-500 font-medium mb-2">
                    No food logged today
                  </p>
                  <p class="text-gray-400 text-sm mb-4">
                    Start tracking your nutrition by logging meals or scanning
                    products
                  </p>
                  <div class="flex justify-center gap-3">
                    <a
                      href="#meals"
                      class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all"
                    >
                      <i data-fa-i2svg=""
                        ><svg
                          class="svg-inline--fa fa-plus"
                          data-prefix="fas"
                          data-icon="plus"
                          role="img"
                          viewBox="0 0 448 512"
                          aria-hidden="true"
                          data-fa-i2svg=""
                        >
                          <path
                            fill="currentColor"
                            d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"
                          ></path></svg
                      ></i>
                      Browse Recipes
                    </a>
                    <a
                      href="/products"
                      class="nav-link inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                    >
                      <i data-fa-i2svg=""
                        ><svg
                          class="svg-inline--fa fa-barcode"
                          data-prefix="fas"
                          data-icon="barcode"
                          role="img"
                          viewBox="0 0 448 512"
                          aria-hidden="true"
                          data-fa-i2svg=""
                        >
                          <path
                            fill="currentColor"
                            d="M32 32C14.3 32 0 46.3 0 64L0 448c0 17.7 14.3 32 32 32s32-14.3 32-32L64 64c0-17.7-14.3-32-32-32zm88 0c-13.3 0-24 10.7-24 24l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24zm72 32l0 384c0 17.7 14.3 32 32 32s32-14.3 32-32l0-384c0-17.7-14.3-32-32-32s-32 14.3-32 32zm208-8l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24s-24 10.7-24 24zm-96 0l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24s-24 10.7-24 24z"
                          ></path></svg
                      ></i>
                      Scan Product
                    </a>
                  </div>
                </div>
    `;
    weeklyChart.classList.remove("grid", "grid-cols-7");
    weeklyChart.innerHTML = `
     <div class="text-center text-gray-400">
                <i class="fa-solid fa-chart-line text-4xl mb-2"></i>
                <p>Weekly nutrition chart will appear here</p>
              </div>
    `;
    return;
  }

  document.getElementById("itemRecipe").innerHTML =
    `Logged Items (${listLoggedItem.length})`;

  clearFoodlog.style.display = "block";

  listLoggedItem.forEach((loggedMeal, index) => {
    loggedItemsList.innerHTML += `
      <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">

        <div class="flex items-center gap-4">

          <img
            src="${loggedMeal.mealSrc}"
            alt="${loggedMeal.name}"
            class="w-14 h-14 rounded-xl object-cover"
          >

          <div>
            <p class="font-semibold text-gray-900">
              ${loggedMeal.name}
            </p>

            <p class="text-sm text-gray-500">
              ${loggedMeal.mealServe}
              <span class="mx-1">•</span>
              <span class="text-emerald-600">Recipe</span>
            </p>

            <p class="text-xs text-gray-400 mt-1">
              ${loggedMeal.time}
            </p>
          </div>

        </div>

        <div class="flex items-center gap-4">

          <div class="text-right">
            <p class="text-lg font-bold text-emerald-600">
              ${Math.round(loggedMeal.calories)}
            </p>

            <p class="text-xs text-gray-500">
              kcal
            </p>
          </div>

          <div class="hidden md:flex gap-2 text-xs text-gray-500">
            <span class="px-2 py-1 bg-blue-50 rounded">
              ${loggedMeal.protein}g P
            </span>

            <span class="px-2 py-1 bg-amber-50 rounded">
              ${loggedMeal.carbs}g C
            </span>

            <span class="px-2 py-1 bg-purple-50 rounded">
              ${loggedMeal.fat}g F
            </span>
          </div>

          <button
            class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2"
            data-index="${index}"
          >
            <i class="fa-solid fa-trash-can"></i>
          </button>

        </div>

      </div>
    `;
  });

  let weekBox = "";

  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const dateString = date.toISOString().split("T")[0];

    const mealsOfDay = listLoggedItem.filter(
      (meal) => meal.date === dateString,
    );

    const dayStyle =
      mealsOfDay.length > 0 ? "bg-indigo-100 rounded-xl" : "bg-gray-50";

    const totalStyle =
      mealsOfDay.length > 0 ? "text-emerald-600" : "text-gray-300";

    const totalCalories = mealsOfDay.reduce(
      (total, meal) => total + Number(meal.calories),
      0,
    );

    const dayName = date.toLocaleDateString("en-US", {
      weekday: "short",
    });

    const dayNumber = date.getDate();

    weeklyChart.classList.add("grid", "grid-cols-7");

    weekBox += `
    <div class="text-center ${dayStyle}">
      <p class="text-xs text-gray-500 mb-1">
        ${dayName}
      </p>

      <p class="text-sm font-medium text-gray-900">
        ${dayNumber}
      </p>

      <div class="mt-2 ${totalStyle}">
        <p class="text-lg font-bold">
          ${Math.round(totalCalories)}
        </p>

        <p class="text-xs">
          kcal
        </p>

        <p class="text-xs text-gray-400 mt-1">
          ${mealsOfDay.length} items
        </p>
      </div>
    </div>
  `;
  }

  weeklyChart.innerHTML = weekBox;

  let btnDele = document.querySelectorAll(".remove-foodlog-item");

  for (let i = 0; i < btnDele.length; i++) {
    btnDele[i].addEventListener("click", function () {
      const index = Number(btnDele[i].getAttribute("data-index"));

      const deletedMeal = listLoggedItem[index];

      currentCalories -= Number(deletedMeal.calories);
      currentProtein -= Number(deletedMeal.protein);
      currentCarbs -= Number(deletedMeal.carbs);
      currentFat -= Number(deletedMeal.fat);

      currentCalories = Math.max(0, currentCalories);
      currentProtein = Math.max(0, currentProtein);
      currentCarbs = Math.max(0, currentCarbs);
      currentFat = Math.max(0, currentFat);

      listLoggedItem.splice(index, 1);

      localStorage.setItem("loggedMeal", JSON.stringify(listLoggedItem));

      list = [currentCalories, currentProtein, currentCarbs, currentFat];

      localStorage.setItem("listTotalNuitron", JSON.stringify(list));

      displaySavedProgress();

      displayLoggedMeal();
    });
  }
}

clearFoodlog.addEventListener("click", function () {
  Swal.fire({
    title: "Clear Today's Log?",
    text: "This will remove all logged food items for today.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, clear it!",
  }).then((result) => {
    if (result.isConfirmed) {
      listLoggedItem = [];

      currentCalories = 0;
      currentProtein = 0;
      currentCarbs = 0;
      currentFat = 0;

      localStorage.setItem("loggedMeal", JSON.stringify(listLoggedItem));

      localStorage.setItem("listTotalNuitron", JSON.stringify([0, 0, 0, 0]));

      displayLoggedMeal();
      displaySavedProgress();

      document.getElementById("itemRecipe").innerHTML =
        `Logged Items (${listLoggedItem.length})`;

      Swal.fire({
        title: "Deleted!",
        text: "Your food log has been cleared.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
});

async function getBrowserCategory() {
  try {
    let req = await fetch(
      "https://nutriplan-api.vercel.app/api/products/categories",
    );

    let resp = await req.json();

    let dataType = resp.results;

    const categoryStyle = {
      "Breakfast Cereals": {
        icon: "fa-wheat-awn",
        color: "bg-orange-500",
      },

      Beverages: {
        icon: "fa-bottle-water",
        color: "bg-gradient-to-r from-blue-500 to-cyan-500",
      },

      Snacks: {
        icon: "fa-cookie-bite",
        color: "bg-pink-500",
      },

      "Dairy Products": {
        icon: "fa-cheese",
        color: "bg-blue-500",
      },

      Dairy: {
        icon: "fa-cheese",
        color: "bg-blue-500",
      },

      Cheeses: {
        icon: "fa-cheese",
        color: "bg-orange-500",
      },

      Yogurts: {
        icon: "fa-bowl-food",
        color: "bg-pink-500",
      },

      Chocolates: {
        icon: "fa-cookie-bite",
        color: "bg-orange-500",
      },

      "Biscuits & Cookies": {
        icon: "fa-cookie",
        color: "bg-amber-500",
      },

      "Ice Cream": {
        icon: "fa-ice-cream",
        color: "bg-pink-500",
      },

      Breads: {
        icon: "fa-bread-slice",
        color: "bg-amber-500",
      },

      Waters: {
        icon: "fa-glass-water",
        color: "bg-gradient-to-r from-blue-500 to-cyan-500",
      },

      Sodas: {
        icon: "fa-bottle-droplet",
        color: "bg-red-500",
      },

      Coffees: {
        icon: "fa-mug-hot",
        color: "bg-green-500",
      },

      Teas: {
        icon: "fa-mug-saucer",
        color: "bg-green-500",
      },

      Fruits: {
        icon: "fa-apple-whole",
        color: "bg-red-500",
      },

      Vegetables: {
        icon: "fa-carrot",
        color: "bg-green-500",
      },

      Meats: {
        icon: "fa-drumstick-bite",
        color: "bg-red-600",
      },

      "Fish & Seafood": {
        icon: "fa-fish",
        color: "bg-gradient-to-r from-blue-500 to-cyan-500",
      },

      "Plant-based Foods": {
        icon: "fa-seedling",
        color: "bg-emerald-500",
      },

      "Chips & Fries": {
        icon: "fa-french-fries",
        color: "bg-yellow-500",
      },

      Sauces: {
        icon: "fa-bottle-droplet",
        color: "bg-red-500",
      },

      Spreads: {
        icon: "fa-jar",
        color: "bg-amber-500",
      },

      Pasta: {
        icon: "fa-wheat-awn",
        color: "bg-orange-500",
      },

      Desserts: {
        icon: "fa-cake-candles",
        color: "bg-purple-500",
      },
    };

    let dataTypeBox = "";

    for (let i = 0; i < dataType.length; i++) {
      const category = dataType[i];

      const style = categoryStyle[category.name] || {
        icon: "fa-utensils",
        color: "from-orange-500 to-amber-500",
      };

      dataTypeBox += `
            <button
              class="product-category-btn flex-shrink-0 px-5 py-3
              ${style.color}
              text-white rounded-xl font-semibold
              hover:brightness-110 hover:shadow-lg
              transition-all duration-200"
              data-category="${category.name}"
            >
              <i class="fa-solid ${style.icon} mr-2"></i>
              ${category.name}
            </button>
`;
    }

    productCategories.innerHTML = dataTypeBox;

    let productCategoryBtn = document.querySelectorAll(".product-category-btn");

    for (let k = 0; k < productCategoryBtn.length; k++) {
      productCategoryBtn[k].addEventListener("click", function () {
        let categoryName = this.getAttribute("data-category").toLowerCase();

        getProductByCategory(categoryName);
      });
    }
  } catch (error) {
    console.log(error);
  }
}

getBrowserCategory();

async function getBySearchCategory(searchProduct) {
  let req = await fetch(
    `https://nutriplan-api.vercel.app/api/products/search?q=${searchProduct}&page=1&limit=24`,
  );

  let resp = await req.json();

  dataProduct = resp.results;

  displayProducts();
  addProductClickEvents();
}

searchProductBtn.addEventListener("click", async function () {
  try {
    const searchValue = productSearchInput.value.trim();

    if (searchValue === "") {
      Swal.fire({
        icon: "warning",
        title: "Empty Search",
        text: "Please enter a product name first.",
        confirmButtonText: "OK",
      });

      productsCount.innerHTML = `Write The Input Search`;

      return;
    }

    productsGrid.innerHTML = `
    <div class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
    </div>
    `;

    await getBySearchCategory(searchValue);
    productsCount.innerHTML = `Found ${dataProduct.length} products for "${searchValue}"`;
  } catch (error) {
    console.log("error");
  }
});

productsGrid.innerHTML = `
            <div id="products-empty" class="py-12">
                  <div class="text-center">
                      <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <i class="fa-solid fa-box-open"></i>
                      </div>
                      <p class="text-gray-500 text-lg mb-2">No products to display</p>
                      <p class="text-gray-400 text-sm">Search for a product or browse by category</p>
                  </div>
              </div>
`;
const nutritionStyles = {
  a: {
    badge: "bg-green-500",
    box: "bg-green-50",
    text: "Excellent",
  },

  b: {
    badge: "bg-lime-500",
    box: "bg-lime-50",
    text: "Good",
  },

  c: {
    badge: "bg-yellow-500",
    box: "bg-yellow-50",
    text: "Average",
  },

  d: {
    badge: "bg-orange-500",
    box: "bg-orange-50",
    text: "Poor",
  },

  e: {
    badge: "bg-red-500",
    box: "bg-red-50",
    text: "Bad",
  },
};

const nutritionColors = {
  a: "bg-green-500",
  b: "bg-lime-500",
  c: "bg-yellow-500",
  d: "bg-orange-500",
  e: "bg-red-500",
};

let dataProduct;

async function getProductByCategory(categoryName) {
  try {
    productsGrid.classList.add(
      "grid",
      "grid-cols-1",
      "md:grid-cols-2",
      "lg:grid-cols-3",
      "xl:grid-cols-4",
      "gap-5",
    );

    productsGrid.innerHTML = `
  <div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>
  `;
    let req = await fetch(
      `https://nutriplan-api.vercel.app/api/products/category/${categoryName}`,
    );

    let resp = await req.json();

    dataProduct = resp.results;

    if (dataProduct.length === 0) {
      productsGrid.classList.remove(
        "grid",
        "grid-cols-1",
        "md:grid-cols-2",
        "lg:grid-cols-3",
        "xl:grid-cols-4",
        "gap-5",
      );
      productsGrid.innerHTML = `
            <div id="products-empty" class="py-12">
                  <div class="text-center">
                      <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <i class="fa-solid fa-box-open"></i>
                      </div>
                      <p class="text-gray-500 text-lg mb-2">No products to display</p>
                      <p class="text-gray-400 text-sm">Search for a product or browse by category</p>
                  </div>
              </div>
`;
      productsCount.innerHTML = `No products found in ${categoryName}`;
      return;
    }

    productsCount.innerHTML = `Found ${dataProduct.length} products for "${categoryName}"`;

    // products

    displayProducts();

    addProductClickEvents();
  } catch (error) {
    productsGrid.innerHTML = `
      <div class="py-12">
        <div class="text-center">
          <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-box-open text-3xl text-gray-400"></i>
          </div>

          <p class="text-gray-500 text-lg mb-2">
            Product not found
          </p>

          <p class="text-gray-400 text-sm">
            Please check the barcode and try again
          </p>
        </div>
      </div>
    `;
  }
}

function closeModalScanner() {
  productDetailModal.classList.add("hidden");
}

// Display Products

function displayProducts(products = dataProduct) {
  productsGrid.classList.remove(
    "grid",
    "grid-cols-1",
    "md:grid-cols-2",
    "lg:grid-cols-3",
    "xl:grid-cols-4",
    "gap-5",
  );

  if (products.length === 0) {
    productsGrid.innerHTML = `
      <div id="products-empty" class="py-12">
        <div class="text-center">
          <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-magnifying-glass text-3xl text-gray-400"></i>
          </div>

          <p class="text-gray-500 text-lg mb-2">
            No products found
          </p>

          <p class="text-gray-400 text-sm">
            Try searching with a different product name
          </p>
        </div>
      </div>
    `;

    return;
  }
  productsGrid.classList.add(
    "grid",
    "grid-cols-1",
    "md:grid-cols-2",
    "lg:grid-cols-3",
    "xl:grid-cols-4",
    "gap-5",
  );

  let productBox = "";

  for (let j = 0; j < products.length; j++) {
    const grade = products[j].nutritionGrade?.toLowerCase(); //

    const gradeColor = nutritionColors[grade] || "bg-gray-400"; //
    productBox += `
    <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${products[j].barcode}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src=${products[j].image}
                    alt="${products[j].name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                ${
                  products[j].nutritionGrade
                    ? `
                          <div
                            class="absolute top-2 left-2 ${gradeColor}
                            text-white text-xs font-bold px-2 py-1 rounded uppercase"
                          >
                            Nutri-Score ${products[j].nutritionGrade}
                          </div>
                        `
                    : ""
                }

                  <!-- NOVA Badge -->
                    ${
                      products[j].novaGroup !== undefined
                        ? `
                          <div
                            class="NOVABadge absolute top-2 right-2 ${gradeColor} text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                            title="NOVA ${products[j].novaGroup}"
                          >
                            ${products[j].novaGroup}
                          </div>
                        `
                        : ""
                    }
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${products[j].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${products[j].name}
                  </h3>

                  <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span>
                      <i class="fa-solid fa-weight-scale mr-1"></i>
                      ${products[j].weight || "N/A"}
                    </span>

                    <span>
                      <i class="fa-solid fa-fire mr-1"></i>
                      ${products[j].nutrients.calories} kcal/100g
                    </span>
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${products[j].nutrients.protein.toFixed(2)}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${products[j].nutrients.carbs.toFixed(2)}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${products[j].nutrients.fat.toFixed(2)}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${products[j].nutrients.sugar.toFixed(2)}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>
    
    
    `;
  }

  productsGrid.innerHTML = productBox;
}

// Add Click Product

function addProductClickEvents(products = dataProduct) {
  const productCard = document.querySelectorAll(".product-card");

  for (let i = 0; i < productCard.length; i++) {
    productCard[i].addEventListener("click", async function (e) {
      e.stopPropagation();

       const allergens = analzeProduct?.data?.allergens ?? [];

      const product = products[i];

      productDetailModal.classList.remove("hidden");

      await analyzeProduct(product);

      if (allergens.length === 0) {
        allergensContainer.innerHTML = `
    <p class="text-gray-500">No allergens found</p>
  `;
      } else {
        allergensContainer.innerHTML = `
    <h4 class="font-bold text-red-600">⚠️ Allergens</h4>
    <p>${allergens.join(", ")}</p>
  `;
      }

      saturModalScan.innerHTML = `${analzeProduct.data.totals.saturatedFat.toFixed(1)}g`;

      const ingredients = analzeProduct.data.ingredients;

      if (ingredients.length === 0) {
        productScanIng.innerHTML = `
    <p class="text-sm text-gray-500 text-center py-4">
      No ingredients found
    </p>
  `;
      } else {
        let ingreBox = "";

        for (let j = 0; j < ingredients.length; j++) {
          ingreBox += `
      <p>${ingredients[j].matched.description}</p>
    `;
        }

        productScanIng.innerHTML = ingreBox;
      }
    });
  }
}

function calculateProgress(value, dailyValue) {
  let percentage = (value / dailyValue) * 100;
  return Math.min(percentage, 100);
}

// Close Modal ❌

closeProductModal.addEventListener("click", function (e) {
  e.stopPropagation();
  closeModalScanner();
});

// Close Modal

closeProductSecond.addEventListener("click", function (e) {
  e.stopPropagation();
  closeModalScanner();
});

let resp;

// Get Product by  Barcode
async function getProductByBarcode(barcode) {
  try {
    const req = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`,
    );

    if (!req.ok) {
      throw new Error(`HTTP Error: ${req.status}`);
    }

    resp = await req.json();

    console.log("Barcode Product:", resp);
    dataProduct = [resp.result];

    displayProducts();
    addProductClickEvents();
  } catch (error) {
    console.error("Barcode Error:", error);

    productsGrid.classList.remove(
      "grid",
      "grid-cols-1",
      "md:grid-cols-2",
      "lg:grid-cols-3",
      "xl:grid-cols-4",
      "gap-5",
    );

    productsGrid.innerHTML = `
      <div class="py-12">
        <div class="text-center">
          <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-box-open text-3xl text-gray-400"></i>
          </div>

          <p class="text-gray-500 text-lg mb-2">
            Product not found
          </p>

          <p class="text-gray-400 text-sm">
            Please check the barcode and try again
          </p>
        </div>
      </div>
    `;
  }
}

// Barcode Click

lookupBarcodeBtn.addEventListener("click", async function () {
  productsGrid.innerHTML = `
<div class="flex items-center justify-center py-12">
  <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>
`;
  try {
    const searchBarcode = barcodeInput.value.trim();

    if (searchBarcode === "") {
      Swal.fire({
        icon: "warning",
        title: "Empty Search",
        text: "Please enter a product Barcode.",
        confirmButtonText: "OK",
      });

      productsCount.innerHTML = `No product found with barcode`;

      return;
    }

    await getProductByBarcode(searchBarcode);
    productsCount.innerHTML = `Found product: ${resp.result.name}`;
    if (+searchBarcode !== +resp.result.barcode) {
      productsCount.innerHTML = `No product found with barcode: "${searchBarcode}"`;
    }
  } catch (error) {}
});

// Filteration Products

nutriScoreFilter.forEach((button) => {
  button.addEventListener("click", () => {
    try {
      productsGrid.innerHTML = `
      <div class="flex items-center justify-center py-12">
         <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
      `;
      setTimeout(() => {
        nutriScoreFilter.forEach((btn) => {
          btn.classList.remove(
            "bg-emerald-600",
            "text-white",
            "bg-green-100",
            "text-green-700",
            "bg-lime-100",
            "text-lime-700",
            "bg-yellow-100",
            "text-yellow-700",
            "bg-orange-100",
            "text-orange-700",
            "bg-red-100",
            "text-red-700",
          );

          btn.classList.add("bg-gray-100", "text-gray-700");
        });

        button.classList.remove("bg-gray-100", "text-gray-700");
        button.classList.add("bg-emerald-600", "text-white");

        const grade = button.getAttribute("data-grade")?.toLowerCase();

        if (grade === "") {
          displayProducts(dataProduct);

          productsCount.innerHTML = `Found ${dataProduct.length} products`;

          addProductClickEvents(dataProduct);

          return;
        }

        const filteredProducts = dataProduct.filter((product) => {
          return product.nutritionGrade?.toLowerCase() === grade;
        });

        productsCount.innerHTML = `Found ${filteredProducts.length} products with Nutri-Score ${grade.toUpperCase()}`;

        displayProducts(filteredProducts);

        addProductClickEvents(filteredProducts);
      }, 500);
    } catch (error) {
      console.error("Nutri-Score Filter Error:", error);

      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: "Unable to filter products. Please try again.",
        confirmButtonText: "OK",
      });
    }
  });
});

let analzeProduct;

async function analyzeProduct(product) {
  try {
    const response = await fetch(
      "https://nutriplan-api.vercel.app/api/nutrition/analyze",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "EkjxuXjLpSNif9gpCxec3fnZRLantCUQPgkVi5jH",
        },
        body: JSON.stringify({
          recipeName: product.name,
          ingredients: [product.name],
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    analzeProduct = await response.json();

    const allergens = analzeProduct?.data?.allergens ?? [];

    console.log("Product Analysis:", analzeProduct);
    console.log("Allergens:", allergens);

    console.log("Product Analysis:", analzeProduct);
  } catch (error) {
    console.error("Product Analysis Error:", error);
  }
}
