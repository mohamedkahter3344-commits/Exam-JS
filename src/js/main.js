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

let recipeCards;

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

    recipesCount.innerHTML = `Showing ${allMeal.length} recipes`;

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
    console.log(data);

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
  } catch (error) {}
}

getByArea();
