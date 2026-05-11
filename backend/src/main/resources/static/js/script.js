/* ========================= */
/* DOM ELEMENTS */
/* ========================= */

const productGrid = document.getElementById("productGrid");
const buttons = document.querySelectorAll(".category-btn");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");

let allProducts = [];
let cart = [];

/* ========================= */
/* FETCH PRODUCTS */
/* ========================= */

async function fetchProducts(category = "all") {
  try {
    let url = "/api/products";

    if (category !== "all") {
      url = `/api/products/category/${category}`;
    }

    const response = await fetch(url);
    const products = await response.json();

    allProducts = products;
    renderProducts(products);
  } catch (error) {
    console.log("ERROR FETCHING PRODUCTS:", error);
  }
}

/* ========================= */
/* RENDER PRODUCTS */
/* ========================= */

function renderProducts(products) {
  if (!productGrid) return;

  productGrid.innerHTML = "";

  if (!products.length) {
    productGrid.innerHTML = `<h2>NO PRODUCTS FOUND</h2>`;
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("article");

    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.imageUrl}" class="dynamic-image" alt="${product.name}">

      <div class="product-info">
        <h2>${product.name}</h2>

        <p>${product.description}</p>

        <div class="product-price">₹${product.price}</div>

        <div class="product-buttons">
          <button class="add-cart-btn">ADD TO CART</button>

          <button class="view-btn">VIEW</button>
        </div>
      </div>
    `;

    /* ADD TO CART */
    card.querySelector(".add-cart-btn").addEventListener("click", () => {
      addToCart(product.id, product.name, product.price, product.imageUrl);
    });

    /* VIEW BUTTON */
    card.querySelector(".view-btn").addEventListener("click", () => {
      window.location.href = `/product.html?id=${product.id}`;
    });

    productGrid.appendChild(card);
  });
}

/* ========================= */
/* CATEGORY FILTER */
/* ========================= */

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    fetchProducts(button.dataset.category);
  });
});

/* ========================= */
/* SEARCH */
/* ========================= */

if (searchInput) {
  searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = allProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(value) ||
        product.description.toLowerCase().includes(value),
    );

    renderProducts(filtered);
  });
}

/* ========================= */
/* CART SYSTEM */
/* ========================= */

function addToCart(id, name, price, imageUrl) {
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id,
      name,
      price,
      imageUrl,
      quantity: 1,
    });
  }

  updateCart();
}

function updateCart() {
  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart">YOUR CART IS EMPTY</p>`;

    cartCount.innerText = 0;
    cartTotal.innerText = 0;

    return;
  }

  let total = 0;
  let count = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
    count += item.quantity;

    cartItemsContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.imageUrl}" />

        <div class="cart-item-info">
          <h4>${item.name}</h4>

          <p>₹${item.price}</p>

          <p>Qty: ${item.quantity}</p>

          <button onclick="removeFromCart(${item.id})">
            REMOVE
          </button>
        </div>
      </div>
    `;
  });

  cartCount.innerText = count;
  cartTotal.innerText = total;
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);

  updateCart();
}

/* ========================= */
/* CLEAR CART */
/* ========================= */

const clearCartBtn = document.getElementById("clearCartBtn");

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", () => {
    cart = [];
    updateCart();
  });
}

/* ========================= */
/* CHECKOUT */
/* ========================= */

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", async () => {
    if (cart.length === 0) {
      alert("YOUR CART IS EMPTY");
      return;
    }

    const totalAmount = parseInt(cartTotal.innerText);

    try {
      const res = await fetch(
        `/api/payment/create-order?amount=${totalAmount}`,
        {
          method: "POST",
        },
      );

      const order = await res.json();

      const options = {
        key: "rzp_test_SnYyKabMjAvHR7",

        amount: order.amount,

        currency: order.currency,

        name: "FASHIONHUB",

        order_id: order.id,

        handler: function () {
          alert("PAYMENT SUCCESSFUL");

          cart = [];

          updateCart();
        },
      };

      const razorpay = new Razorpay(options);

      razorpay.open();
    } catch (err) {
      console.log(err);

      alert("PAYMENT FAILED");
    }
  });
}

function addToCart(id, name, price, imageUrl) {
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id,
      name,
      price,
      imageUrl,
      quantity: 1,
    });
  }

  saveCart();

  updateCart();
}

/* ========================= */
/* UPDATE CART */
/* ========================= */

function updateCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `

      <div class="empty-cart-box">

        <h3>YOUR CART IS EMPTY</h3>

        <p>
          Add premium fashion products to continue shopping.
        </p>

      </div>

    `;

    cartCount.innerText = 0;

    cartTotal.innerText = 0;

    document.getElementById("summaryItems").innerText = 0;

    return;
  }

  let total = 0;

  let count = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    count += item.quantity;

    cartItemsContainer.innerHTML += `

      <div class="cart-item">

        <img src="${item.imageUrl}" />

        <div class="cart-item-info">

          <h4>${item.name}</h4>

          <p>PRICE: ₹${item.price}</p>

          <p>
            SUBTOTAL:
            ₹${item.price * item.quantity}
          </p>

          <div class="quantity-controls">

            <button onclick="decreaseQty(${item.id})">
              -
            </button>

            <span class="quantity-number">
              ${item.quantity}
            </span>

            <button onclick="increaseQty(${item.id})">
              +
            </button>

          </div>

          <button
            class="remove-btn"
            onclick="removeFromCart(${item.id})"
          >
            REMOVE
          </button>

        </div>

      </div>

    `;
  });

  cartCount.innerText = count;

  cartTotal.innerText = total;

  document.getElementById("summaryItems").innerText = count;

  saveCart();
}

/* ========================= */
/* QUANTITY */
/* ========================= */

function increaseQty(id) {
  const item = cart.find((i) => i.id === id);

  item.quantity++;

  updateCart();
}

function decreaseQty(id) {
  const item = cart.find((i) => i.id === id);

  if (item.quantity > 1) {
    item.quantity--;
  } else {
    cart = cart.filter((i) => i.id !== id);
  }

  updateCart();
}

/* ========================= */
/* REMOVE */
/* ========================= */

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);

  updateCart();
}

/* ========================= */
/* LOCAL STORAGE */
/* ========================= */

function saveCart() {
  localStorage.setItem("fashionhub-cart", JSON.stringify(cart));
}

function loadCart() {
  const stored = localStorage.getItem("fashionhub-cart");

  if (stored) {
    cart = JSON.parse(stored);

    updateCart();
  }
}
/* ========================= */
/* INIT */
/* ========================= */

document.addEventListener("DOMContentLoaded", () => {
  fetchProducts();
  updateCart();
});
