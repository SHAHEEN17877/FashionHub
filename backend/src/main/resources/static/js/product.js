const container = document.getElementById("productDetail");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function loadProduct() {
  try {
    const res = await fetch(`/api/products/${id}`);
    const product = await res.json();

    container.innerHTML = `
      <div class="product-card">

        <img src="${product.imageUrl}" class="dynamic-image"/>

        <div class="product-info">

          <h2>${product.name}</h2>

          <p>${product.description}</p>

          <div class="product-price">
            ₹${product.price}
          </div>

          <button onclick="addToCart()">
            ADD TO CART
          </button>

        </div>

      </div>
    `;

  } catch (err) {
    console.log(err);
    container.innerHTML = "<h2>PRODUCT NOT FOUND</h2>";
  }
}

function addToCart() {
  alert("Add to cart clicked");
}

loadProduct();