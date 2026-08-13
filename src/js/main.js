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

async function getAllMeal() {
  try {
    loading.classList.remove("loading");
    let resp = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25",
    );

    let req = await resp.json();

    let allMeal = req.results;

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
    const recipeCards = document.querySelectorAll(".recipe-card");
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
  } finally {
    setTimeout(() => {
      loading.classList.add("loading");
    }, 3000);
  }
}

getAllMeal();

let meal;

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
        <span>Log Meal</span>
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
      const videoId = new URL(meal.youtube).searchParams.get("v");

      if (videoId) {
        videoMeal.querySelector("iframe").src =
          `https://www.youtube.com/embed/${videoId}`;
      }
    } else if (meal.youtube === "") {
      document.getElementById("videoSection").classList.add("hidden");
    }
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
