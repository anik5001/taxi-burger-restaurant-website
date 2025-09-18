const categoryContainer = document.getElementById("category-container");

const foodContainer = document.getElementById("food-container");
const cartContainer = document.getElementById("cart-container");
let carts = [];
let total = 0;

const loadCategoryFood = () => {
  fetch(" https://taxi-kitchen-api.vercel.app/api/v1/categories")
    .then((res) => res.json())
    .then((data) => {
      displayCategoryFood(data.categories);
    });
};
const displayCategoryFood = (categories) => {
  categories.forEach((category) => {
    categoryContainer.innerHTML += `
     <button id=${category.id} class="btn btn-block shadow btn-category">
          <img src="${category.categoryImg}" alt="" class="w-10" />
          ${category.categoryName}
        </button>
    
    
    `;

    // console.log(category);
  });
  // console.log(categories);
};
const loadRandomFood = () => {
  fetch(" https://taxi-kitchen-api.vercel.app/api/v1/foods/random")
    .then((res) => res.json())
    .then((data) => {
      displayRandomFoods(data.foods);
    });
};
const displayRandomFoods = (foods) => {
  foodContainer.innerHTML = "";
  foods.forEach((food) => {
    // console.log(food);
    foodContainer.innerHTML += `
     <div class="p-5 bg-white flex gap-3 shadow rounded-xl">
          <div class="img flex-1">
            <img src="${food.foodImg}" alt=""
              class="w-[160px] rounded-xl h-[160px] object-cover" />
          </div>
          <div class="flex-2">
            <h1 id='${food.id}' class="text-xl font-bold">
              ${food.title}
            </h1>

            <div class="badge badge-warning">Vegan</div>

            <div class="divider divider-end">
              <h2 class="text-yellow-600 font-semibold">
                $ <span class="price">${food.price}</span> BDT
              </h2>
            </div>

            <button class="btn btn-warning">
              <i class="fa-solid fa-square-plus"></i>
              Add This Item
            </button>
          </div>
        </div>
    
    
    `;
    // console.log(food);
  });
};
categoryContainer.addEventListener("click", (e) => {
  if (e.target.className.includes("btn-category")) {
    loadCategoryFoodById(e.target.id);
  }
});
const loadCategoryFoodById = (id) => {
  fetch(` https://taxi-kitchen-api.vercel.app/api/v1/categories/${id}`)
    .then((res) => res.json())
    .then((data) => {
      displayCategoryFoodById(data.foods);
    });
};
const displayCategoryFoodById = (foods) => {
  foodContainer.innerHTML = "";
  foods.forEach((food) => {
    foodContainer.innerHTML += `
     <div class="p-5 bg-white flex gap-3 shadow rounded-xl">
          <div class="img flex-1">
            <img src="${food.foodImg}" alt=""
              class="w-[160px] rounded-xl h-[160px] object-cover" />
          </div>
          <div class="flex-2">
            <h1 id='${food.id}' class="text-xl font-bold">
              ${food.title}
            </h1>

            <div class="badge badge-warning">Vegan</div>

            <div class="divider divider-end">
              <h2 class="text-yellow-600 font-semibold">
                $ <span class="price">${food.price}</span> BDT
              </h2>
            </div>

            <button class="btn btn-warning">
              <i class="fa-solid fa-square-plus"></i>
              Add This Item
            </button>
          </div>
        </div>
    
    
    `;
    // console.log(food);
  });
};

foodContainer.addEventListener("click", (e) => {
  if (e.target.innerText === "Add This Item") {
    const title = e.target.parentNode.children[0].innerText;
    const price = Number(
      e.target.parentNode.children[2].children[0].children[0].innerText
    );
    const img = e.target.parentNode.parentNode.children[0].children[0].src;

    const id = e.target.parentNode.children[0].id;

    console.log(id);

    let cartItem = {
      id: id,
      img: img,
      title: title,
      price: price,
    };
    carts.push(cartItem);
    // console.log(carts);
    displayCartItem(carts);
  }
});
const displayCartItem = (carts) => {
  cartContainer.innerHTML = "";
  total = 0;
  carts.forEach((cart) => {
    total = Number(total + cart.price);

    cartContainer.innerHTML += `
       <div class="p-1 bg-white flex gap-3 shadow rounded-xl relative">
          <div class="img">
            <img src="${cart.img}" alt=""
              class="w-[50px] rounded-xl h-[50px] object-cover" />
          </div>
          <div class="flex-1">
            <h1 id='${cart.id}' class="text-xs font-bold">
              ${cart.title}
            </h1>

            <div class="">
              <h2 class="text-yellow-600 font-semibold">
                $ <span class="price">${cart.price}</span> BDT
              </h2>
            </div>
          </div>
          <div
            class="w-6 h-6 flex justify-center items-center bg-red-600 rounded-full absolute -top-1 -right-1 text-white">
            <i class="fa-solid fa-xmark"></i>
          </div>
        </div>



   `;
  });
  document.getElementById("totalPrice").innerText = total;
};
cartContainer.addEventListener("click", (e) => {
  if (e.target.className.includes("fa-xmark")) {
    const id = e.target.parentNode.parentNode.children[1].children[0].id;
    // console.log(id);
    filteredCart(id);
  }
});
const filteredCart = (id) => {
  const filteredCart = carts.filter((cart) => cart.id !== id);
  carts = filteredCart;
  displayCartItem(carts);
};
loadCategoryFood();
loadRandomFood();
