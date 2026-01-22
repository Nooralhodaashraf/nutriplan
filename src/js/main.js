let sidebtn = document.getElementById("header-menu-btn");
let sidebar = document.getElementById("sidebar");
let sidebarClose = document.getElementById("sidebar-close-btn");
let body = document.querySelector("body");
let sideOverlay = document.getElementById("sidebar-overlay");
// let buttons = document.querySelectorAll("li");
let mealBtn = document.getElementById("mealbutton");
let productBtn = document.getElementById("productbutton");
let logBtn = document.getElementById("logbutton");
let mealSec = document.getElementById("mealsec");
let prodSec = document.getElementById("products-section");
let logSec = document.getElementById("foodlog-section");
let sections = [mealSec, prodSec, logSec];
let buttons = [mealBtn, productBtn, logBtn];
let title = document.getElementsByTagName("h1");
let allAreas;
let allCatigorieas;
let allMeals;
let categoryBtn = [];
let meal;
let areaBtn=[];
let cardsRes=[];
let detailsSec=document.getElementById("meal-details");
let myGrad =[];
let gradiant;
let instructions;
let bcBtn = document.getElementById("back-to-meals-btn");
let addLog = document.getElementById("add-log");
let mainBtn =[bcBtn,addLog];
const myApiKey = "dXe51eihhCkTxAlwHh7hd5xQFGS7bh1ppaey705C";
let searchInput = document.getElementById("search-filters-section");
let productsData;
let productsItems;
let productSec= document.getElementById("products-grid");
let searched;
let searchIn =document.getElementById("product-search-input");
let productsSearch;
let logMealBtn = document.getElementById("log-meal-btn");
let logModal = document.getElementById("log-meal-modal");
let logModalClose =document.getElementById("cancel-log-meal");
let addLogedBtn = document.getElementById("confirm-log-meal");
let logedRes =[];
let displayLogSec=document.getElementById("foodlog-today-section");
let myLog = document.getElementById("mylog");
let meals = JSON.parse(localStorage.getItem("mealsLog")) || [];



 sidebtn.addEventListener("click", function (e) {
    e.stopPropagation();
   sidebar.classList.add("open");
body.style.overflow = "auto"; 
sideOverlay.classList.add("active")
 });
 sidebar.addEventListener("click", function (e) {
   e.stopPropagation();
 });
 window.addEventListener("click", function () {
   sidebar.classList.remove("open");
   sideOverlay.classList.remove("active")
 });
  sidebarClose.addEventListener("click", function () {
   sidebar.classList.remove("open");
   sideOverlay.classList.remove("active")
 });
//done كود فتح وقفل السايدبار
buttons.forEach(function(btn, index) {
  btn.addEventListener("click", function() {
    buttons.forEach(function(b){
      b.classList.remove("bg-emerald-50","text-emerald-700");
      b.classList.add("text-gray-600", "hover:bg-gray-50");
    });
    sections.forEach(function(sec){
      sec.style.display = "none";
      detailsSec.style.display = "none";
    });
    btn.classList.add("bg-emerald-50", "text-emerald-700");
    btn.classList.remove("text-gray-600", "hover:bg-gray-50");
    sections[index].style.display = "block";

   //if(sections[index]==0){
    //   title.innerHTML = "Meals & Recipes";
    // } else if(sections[index]== 1){
    //   title.innerHTML = "Product Scanner";
    // } else if(sections[index]== 2){
    //   title.innerHTML = "Food Log";
    // }  مش راضية تشتتغل 
    sidebar.classList.remove("open");
    sideOverlay.classList.remove("active");
  });
});
//كود تبديل السكاشن done 

// كدا خلصنا كود ال sidebar


//فانكشن انواع  بلدان الاكلات 


 async function getcat(){
 let cats = await fetch("https://nutriplan-api.vercel.app/api/meals/categories");
  // console.log (cats);
 if (cats.status===200|| cats.ok){
  let catsData= await cats.json();
  console.log(catsData.results);
  allCatigorieas = catsData.results;
   displayCategory();
 }

 }
 async function getmeals(meal = "Chicken",selectedArea= "Egyptian"){
 let meals =await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=${meal}&page=1&limit=25`);
  // console.log (meals);
 if (meals.status===200|| meals.ok){
  let mealsData= await meals.json();
  console.log(mealsData.results);
    allMeals = mealsData.results;
 }
 displayMeals();

 }
 
 function displayMeals(){
  let cartona =``
  for( let i=0;i< allMeals.length ;i++ ){
    cartona+=`<div 
                class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-meal-id="${allMeals[i].id}"
              >
                <div  class="relative h-48 overflow-hidden">
                  <img
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src="${allMeals[i].thumbnail}"
                    alt="${allMeals[i].name}"
                    loading="lazy"
                  />
                  <div class="absolute bottom-3 left-3 flex gap-2">
                    <span
                      class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                    >${allMeals[i].category}
                    </span>
                    <span
                      class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                    >
                      ${allMeals[i].area}
                    </span>
                  </div>
                </div>
                <div class="p-4">
                  <h3
                    class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                  >
                    ${allMeals[i].name}
                  </h3>
                  <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                    Delicious recipe to try!
                  </p>
                  <div class="flex items-center justify-between text-xs">
                    <span class="font-semibold text-gray-900">
                      <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                      ${allMeals[i].category}
                    </span>
                    <span class="font-semibold text-gray-500">
                      <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                     ${allMeals[i].area}
                    </span>
                  </div>
                </div>
              </div>
    `

  } 
     document.getElementById("recipes-grid").innerHTML = cartona;
     document.getElementById("recipes-count").innerHTML=`Showing ${allMeals.length} recipes`;
      cardsRes = Array.from(
    document.querySelectorAll(".recipe-card")
  );
  for(let i=0; i<cardsRes.length;i++){
      cardsRes[i].addEventListener("click", function(e){
        let index = cardsRes.indexOf(e.currentTarget)
      console.log(index)
      let resID=allMeals[index].id;
       details(resID);
    async  function details(resID){
      let idDetails = await  fetch(`https://nutriplan-api.vercel.app/api/meals/${resID}`)
       if (idDetails.status===200|| areas.ok){
       let idData = await idDetails.json();
      let currRes=  idData.result;
     
      detailsSec.style.display = "block";
            mealSec.style.display = "none";
            let currIngre=Array.from(currRes.ingredients);
            // console.log(currIngre)
let ingredientsForApi = currIngre.map(item => {
  return `${item.measure} ${item.ingredient}`;
});
// من اول هنا **********************************************
let nutritionRes = await fetch(
  "https://nutriplan-api.vercel.app/api/nutrition/analyze",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": myApiKey
    },
    body: JSON.stringify({
      recipeName: currRes.name,
      ingredients: ingredientsForApi
    })
  }
);
// لحد هنا خليت شات يظبطلي الكود بتاعي لاني مكنتش فاهمه كتابته الصح ازاي والكود القديم اهو 
/** await fetch(`https://nutriplan-api.vercel.app/api/nutrition/analyze`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": myApiKey
  }
})
let nutre = await fetch(``)
console.log(nutre.result)
بس مهم جدا اوقات بلاقيه بيشتغل عادي واوقات بيديني bad request  */
let nutre = await nutritionRes.json();
console.log(nutre);

for(let m=0 ; m<currIngre.length;m++) 
   {gradiant +=`<div
                     class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                   >
                     <input
                       type="checkbox"
                       class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                     />
                     <span class="text-gray-700">
                       <span class="font-medium text-gray-900">${currIngre[m].ingredient}</span>
                       ${currIngre[m].measure}
                     </span>
                   </div>`}
                   let currIstruc=Array.from(currRes.instructions);
                   for(let q=1 ; q<=currIstruc.length;q++)
                      {instructions +=`
                         <div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                      ${q}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                       ${currIstruc[q]}
                    </p>
                  </div>
   `}



            detailsSec.innerHTML =`  
        <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${currRes.thumbnail}"
                alt="${currRes.name}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${currRes.tags[0]}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${currRes.area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >${currRes.tags[1]}</span
                  >
                </div>
                <h2 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${currRes.name}
                </h2>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
            <div
            class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            id="log-meal-modal"
            style="display: none"
          >
            <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
              <div class="flex items-center gap-4 mb-6">
                <img
                  src="${currRes.thumbnail}"
                  alt="${currRes.name}"
                  class="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
                  <p class="text-gray-500 text-sm">${currRes.name}</p>
                </div>
              </div>

              <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2"
                  >Number of Servings</label
                >
                <div class="flex items-center gap-3">
                  <button
                    id="decrease-servings"
                    class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                  >
                    <i class="text-gray-600" data-fa-i2svg=""
                      ><svg
                        class="svg-inline--fa fa-minus"
                        data-prefix="fas"
                        data-icon="minus"
                        role="img"
                        viewBox="0 0 448 512"
                        aria-hidden="true"
                        data-fa-i2svg=""
                      >
                        <path
                          fill="currentColor"
                          d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"
                        ></path></svg
                    ></i>
                  </button>
                  <input
                    type="number"
                    id="meal-servings"
                    value="1"
                    min="0.5"
                    max="10"
                    step="0.5"
                    class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2"
                  />
                  <button
                    id="increase-servings"
                    class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                  >
                    <i class="text-gray-600" data-fa-i2svg=""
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
                  </button>
                </div>
              </div>

              <div class="bg-emerald-50 rounded-xl p-4 mb-6">
                <p class="text-sm text-gray-600 mb-2">
                  Estimated nutrition per serving:
                </p>
                <div class="grid grid-cols-4 gap-2 text-center">
                  <div>
                    <p
                      class="text-lg font-bold text-emerald-600"
                      id="modal-calories"
                    >
                      1274
                    </p>
                    <p class="text-xs text-gray-500">Calories</p>
                  </div>
                  <div>
                    <p
                      class="text-lg font-bold text-blue-600"
                      id="modal-protein"
                    >
                      32g
                    </p>
                    <p class="text-xs text-gray-500">Protein</p>
                  </div>
                  <div>
                    <p
                      class="text-lg font-bold text-amber-600"
                      id="modal-carbs"
                    >
                      240g
                    </p>
                    <p class="text-xs text-gray-500">Carbs</p>
                  </div>
                  <div>
                    <p class="text-lg font-bold text-purple-600" id="modal-fat">
                      45g
                    </p>
                    <p class="text-xs text-gray-500">Fat</p>
                  </div>
                </div>
              </div>

              <div class="flex gap-3">
                <button
                  id="cancel-log-meal"
                  class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  id="confirm-log-meal"
                  class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
                >
                  <i class="mr-2" data-fa-i2svg=""
                    ><svg
                      class="svg-inline--fa fa-clipboard-list"
                      data-prefix="fas"
                      data-icon="clipboard-list"
                      role="img"
                      viewBox="0 0 384 512"
                      aria-hidden="true"
                      data-fa-i2svg=""
                    >
                      <path
                        fill="currentColor"
                        d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"
                      ></path></svg
                  ></i>
                  Log Meal
                </button>
              </div>
            </div>
          </div>
          </div>
          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${currIngre.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div
                    class=" items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                  ${gradiant}
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                      ${instructions}
                  
                
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${currRes.youtube}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${nutre.data.perServing.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${nutre.data.totals.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutre.data.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: 84%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutre.data.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: 17%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutre.data.perServing.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: 12%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutre.data.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: 14%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutre.data.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: 24%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    `
logMealBtn = document.getElementById("log-meal-btn");
logModal = document.getElementById("log-meal-modal");


     logTheMeal(currRes);
               return (currRes,myLog);
               function logTheMeal(currRes){
logMealBtn.addEventListener("click", function() {
    logModal.style.display = "flex"; 
});
logModalClose = document.getElementById("cancel-log-meal");
logModalClose.addEventListener("click", function() {
    logModal.style.display = "none";
});
let confirmLogBtn = document.getElementById("confirm-log-meal");

confirmLogBtn.addEventListener("click", function() {
    meals.push(currRes);
    localStorage.setItem("meals", JSON.stringify(meals));

        logModal.style.display = "none";
        document.addEventListener("click", function (e) {
  if (e.target.closest("#confirm-log-meal")) {


    Swal.fire({
      icon: "success",
      title: "Meal Logged!",
      html: `
        <p class="text-gray-600">
          Meal added successfully.
        </p>
      `,
      showConfirmButton: false,
      timer: 2500,
      timerProgressBar: true
    });
  }
});
let logedMeals = localStorage.getItem("meals");
let displayLoged = JSON.parse(logedMeals);
console.log(displayLoged)
let logedItems = document.getElementById("logedItems");
let mylogging =``
for(let i=0;i<displayLoged.length;i++){
mylogging+=`<div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
                        <div class="flex items-center gap-4">
                            <img src="${displayLoged[i].thumbnail}" alt="${displayLoged[i].name}" class="w-14 h-14 rounded-xl object-cover">
                            <div>
                                <p class="font-semibold text-gray-900">${displayLoged[i].name}</p>
                                <p class="text-sm text-gray-500">
                                    1 serving
                                    <span class="mx-1">•</span>
                                    <span class="text-emerald-600">Recipe</span>
                                </p>
                                <p class="text-xs text-gray-400 mt-1">9:33 PM</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-4">
                            <div class="text-right">
                                <p class="text-lg font-bold text-emerald-600">${displayLoged[i].name}</p>
                                <p class="text-xs text-gray-500">kcal</p>
                            </div>
                            <div class="hidden md:flex gap-2 text-xs text-gray-500">
                                <span class="px-2 py-1 bg-blue-50 rounded">${displayLoged[i].name}g P</span>
                                <span class="px-2 py-1 bg-amber-50 rounded">${displayLoged[i].carb}g C</span>
                                <span class="px-2 py-1 bg-purple-50 rounded">${displayLoged[i].fat}g F</span>
                            </div>
                            <button class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2" data-index="4">
                                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash-can" data-prefix="fas" data-icon="trash-can" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"></path></svg></i>
                            </button>
                        </div>
                    </div>`
}

// console.log(mylogging)
if(displayLoged){
  console.log(logedItems,mylogging)
   logedItems.innerHTML=mylogging;
}




});

     console.log(currRes,logModal,logMealBtn)

     
document.addEventListener("click",function(e){
console.log(e.target);
if (e.target.closest("#log-meal-btn")){
  logMealBtn=e.target ;
}


logMealBtn.addEventListener("click",function(){
myLog.style.display = "block";
console.log(myLog)
})

})
}
              
              } 
                 }})
      }}
  async function getArea(){
 let areas = await fetch("https://nutriplan-api.vercel.app/api/meals/areas");
  // console.log (areas);
 if (areas.status===200|| areas.ok){
  let areasData= await areas.json();
  // console.log(areasData.results);
    allAreas = areasData.results;
    displayAreas();
 }
 }

  function displayAreas(){
  let cartona =``
  for( let i=0;i< allAreas.length ;i++ ){
    cartona+=`<button class="area-cyc px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all">
               ${allAreas[i].name}
              </button>
    `
  } 
     document.getElementById("areassec").innerHTML = cartona;
      areaBtn = Array.from(
    document.querySelectorAll(".area-cyc")
  );
for(let i=0; i<areaBtn.length;i++){
      areaBtn[i].addEventListener("click", function(e){
let selectedArea = e.currentTarget.textContent.trim();
console.log(selectedArea)
getmeals(selectedArea);
      })
  }
 }
  function displayCategory(){
  let cartona =``
  for( let i=0;i< allCatigorieas.length ;i++ ){
    cartona+=`<div
                class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
                data-category="${allCatigorieas[i].name}"
              >
                <div class="flex items-center gap-2.5">
                  <div
                    class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                  >
                    <i class="fa-solid fa-drumstick-bite"></i>
                  </div>
                  <div>
                    <h3 class="text-sm font-bold text-gray-900">${allCatigorieas[i].name}</h3>
                  </div>
                </div>
              </div>
    `
  } 
     document.getElementById("categories-grid").innerHTML = cartona;
  categoryBtn = Array.from(
    document.querySelectorAll(".category-card")
  );
  for(let i=0; i<categoryBtn.length;i++){
      categoryBtn[i].addEventListener("click", function(e){
      let selectedcat = e.currentTarget.querySelector("h3").textContent;
       meal= selectedcat;
        getmeals(selectedcat);
      })
  }
 } 

 for(let i =0;i<mainBtn.length;i++){
  mainBtn[i].addEventListener("click", function(){
    sections.forEach(function(sec){
      sec.style.display = "none";
        mealSec.style.display = "block";
        /////زرار صفحة الديتالز مش راضي يشتغل نهائي جؤبت حاجات كتير مش بيشتغل اما الكود صح لانه الزرار التاني اشتغل عادي + انتو مكنتوش عاملين الازرار ف ال html 
    })
  })
 }



async function getProducts(productSearch="Nutella"){
let products = await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${productSearch}&page=1&limit=24`);
 if (products.status===200|| products.ok){
   productsData= await products.json();
 }
     productsItems = productsData.results;
  displayProduct();
}

function displayProduct(){
  let productCard =``
 for( let i=0;i< productsItems.length ;i++ ){
    productCard+=`<div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-barcode="${productsItems[i].barcode}">
                <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" src="${productsItems[i].image}" alt="${productsItems[i].name}" loading="lazy">

                  <!-- Nutri-Score Badge -->
                  <div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                    Nutri-Score ${productsItems[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center" title="NOVA 2">
                    ${productsItems[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                    ${productsItems[i].brand}
                  </p>
                  <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
${productsItems[i].name}
                  </h3>

                  <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span><i class="mr-1" data-fa-i2svg=""><svg class="svg-inline--fa fa-weight-scale" data-prefix="fas" data-icon="weight-scale" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M116.6 192c-3-10.1-4.6-20.9-4.6-32 0-61.9 50.1-112 112-112S336 98.1 336 160c0 11.1-1.6 21.9-4.6 32l-71 0 24.6-44.3c6.4-11.6 2.3-26.2-9.3-32.6s-26.2-2.3-32.6 9.3l-37.6 67.7-88.8 0zM128 32L64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64l-64 0C293.3 11.9 260 0 224 0s-69.3 11.9-96 32z"></path></svg></i>250g</span>
                    <span><i class="mr-1" data-fa-i2svg=""><svg class="svg-inline--fa fa-fire" data-prefix="fas" data-icon="fire" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M160.5-26.4c9.3-7.8 23-7.5 31.9 .9 12.3 11.6 23.3 24.4 33.9 37.4 13.5 16.5 29.7 38.3 45.3 64.2 5.2-6.8 10-12.8 14.2-17.9 1.1-1.3 2.2-2.7 3.3-4.1 7.9-9.8 17.7-22.1 30.8-22.1 13.4 0 22.8 11.9 30.8 22.1 1.3 1.7 2.6 3.3 3.9 4.8 10.3 12.4 24 30.3 37.7 52.4 27.2 43.9 55.6 106.4 55.6 176.6 0 123.7-100.3 224-224 224S0 411.7 0 288c0-91.1 41.1-170 80.5-225 19.9-27.7 39.7-49.9 54.6-65.1 8.2-8.4 16.5-16.7 25.5-24.2zM225.7 416c25.3 0 47.7-7 68.8-21 42.1-29.4 53.4-88.2 28.1-134.4-4.5-9-16-9.6-22.5-2l-25.2 29.3c-6.6 7.6-18.5 7.4-24.7-.5-17.3-22.1-49.1-62.4-65.3-83-5.4-6.9-15.2-8-21.5-1.9-18.3 17.8-51.5 56.8-51.5 104.3 0 68.6 50.6 109.2 113.7 109.2z"></path></svg></i>350 kcal/100g</span>
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${productsItems[i].protein}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${productsItems[i].carbs}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${productsItems[i].fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${productsItems[i].suger}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>
    `
  } 
  productSec.innerHTML=productCard;

}

function searchmeals(){
  searchInput.addEventListener("input",function(e){
     searched = e.target.value.trim();

    // console.log(searched)
     if (searched === "") {
           displayMeals();
     }else{
      getmeals(searched)
     }
  })
}


function searchProducts(){
  searchIn.addEventListener("input",function(e){
     productsSearch = e.target.value.trim();

    // console.log(productsSearch)
     if (productsSearch === "") {
           displayMeals();
     }else{
      getProducts(productsSearch)
     }
  })
}





 


searchProducts();
searchmeals();
getmeals();
 getArea();
 getcat();
getProducts();
