/**
 * Assignment 3 — Interactive Brandless Store
 * Plain ES6+ JavaScript: Fetch API, DOM Manipulation, Event Handling,
 * Array Methods (map/filter/reduce), and RegExp Form Validation.
 */

const CART_STORAGE_KEY = "brandless_cart";
const FREE_DELIVERY_THRESHOLD = 3000;
const DELIVERY_FEE = 200;

let cart = loadCart();
let catalogProducts = [];

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage errors if running in restricted context
  }
}

function formatPrice(amount) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

function getCartItemCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function updateHeaderCartCount() {
  const countEl = document.getElementById("cart-count");
  if (countEl) {
    countEl.textContent = String(getCartItemCount());
  }
}

function addToCart(product, quantity = 1) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    cart = cart.map((item) =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  } else {
    cart = [
      ...cart,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      },
    ];
  }
  saveCart();
  updateHeaderCartCount();
}

function changeCartQuantity(productId, delta) {
  cart = cart
    .map((item) =>
      item.id === productId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
  saveCart();
  updateHeaderCartCount();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateHeaderCartCount();
}

async function fetchProducts() {
  const response = await fetch("products.json");
  if (!response.ok) {
    throw new Error(`Failed to load products (${response.status})`);
  }
  return response.json();
}

/* ---------------- Home Page (index.html) ---------------- */

function renderProductGrid(products) {
  const grid = document.getElementById("product-grid");
  const countLabel = document.getElementById("product-count");
  if (!grid) return;

  if (countLabel) {
    countLabel.textContent = `${products.length} products available`;
  }

  grid.innerHTML = products
    .map(
      (product) => `
      <div class="col">
        <article class="product-card">
          <img src="${product.image}" alt="${product.alt}">
          <h3>${product.name}</h3>
          <p class="card-price">${formatPrice(product.price)}</p>
          <div class="card-actions">
            <button type="button" class="btn btn-dark btn-sm add-to-cart-btn" data-id="${product.id}">
              Add to Cart
            </button>
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="btn btn-outline-dark btn-sm">
              View
            </a>
          </div>
        </article>
      </div>`
    )
    .join("");
}

async function initHomePage() {
  const grid = document.getElementById("product-grid");
  const countLabel = document.getElementById("product-count");

  try {
    catalogProducts = await fetchProducts();
    renderProductGrid(catalogProducts);
  } catch (err) {
    if (countLabel) countLabel.textContent = "Could not load products";
    if (grid) {
      grid.innerHTML = `
        <div class="col-12">
          <div class="status-box">
            Unable to load <code>products.json</code>. Please open this site via a local HTTP server.
          </div>
        </div>`;
    }
    console.error(err);
    return;
  }

  grid.addEventListener("click", (event) => {
    const button = event.target.closest(".add-to-cart-btn");
    if (!button) return;

    const productId = button.getAttribute("data-id");
    const product = catalogProducts.find((item) => item.id === productId);
    if (!product) return;

    addToCart(product, 1);

    button.textContent = "Added ✓";
    setTimeout(() => {
      button.textContent = "Add to Cart";
    }, 900);
  });
}

/* ---------------- Product Detail Page (product.html) ---------------- */

async function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");

  try {
    catalogProducts = await fetchProducts();
  } catch (err) {
    console.error(err);
    return;
  }

  const product =
    catalogProducts.find((item) => item.id === requestedId) || catalogProducts[0];
  if (!product) return;

  document.title = `${product.name} | Brandless Store`;
  document.getElementById("detail-img").src = product.image;
  document.getElementById("detail-img").alt = product.alt;
  document.getElementById("detail-category").textContent = product.category;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-price").textContent = formatPrice(product.price);
  document.getElementById("detail-description").textContent = product.description;

  const specsList = document.getElementById("detail-specs");
  specsList.innerHTML = product.specs.map((spec) => `<li>${spec}</li>`).join("");

  const addButton = document.getElementById("detail-add-btn");
  const quantitySelect = document.getElementById("quantity");
  const feedback = document.getElementById("detail-feedback");

  addButton.addEventListener("click", () => {
    const qty = Number.parseInt(quantitySelect.value, 10) || 1;
    addToCart(product, qty);

    feedback.hidden = false;
    feedback.innerHTML = `Added ${qty} × <strong>${product.name}</strong> to cart. <a href="cart.html">View Cart →</a>`;
  });
}

/* ---------------- Cart & Checkout Page (cart.html) ---------------- */

const CHECKOUT_RULES = {
  name: {
    regex: /^[a-zA-Z\s'-]{2,60}$/,
    error: "Enter a valid full name (2–60 letters).",
  },
  email: {
    regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/,
    error: "Enter a valid email address (e.g. name@example.com).",
  },
  phone: {
    regex: /^(?:\+92[\s-]?|0)3\d{2}[\s-]?\d{7}$/,
    error: "Enter a valid phone number (e.g. 0300-1234567 or +92 300 1234567).",
  },
  address: {
    regex: /^.{10,200}$/,
    error: "Enter a complete delivery address (at least 10 characters).",
  },
};

function renderCart() {
  const itemsContainer = document.getElementById("cart-items");
  const emptyBox = document.getElementById("cart-empty");
  const summaryCount = document.getElementById("summary-count");
  const summarySubtotal = document.getElementById("summary-subtotal");
  const summaryDelivery = document.getElementById("summary-delivery");
  const summaryTotal = document.getElementById("summary-total");

  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = "";
    emptyBox.hidden = false;
  } else {
    emptyBox.hidden = true;
    itemsContainer.innerHTML = cart
      .map(
        (item) => `
        <article class="cart-item" data-id="${item.id}">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-info">
            <h3><a href="product.html?id=${encodeURIComponent(item.id)}">${item.name}</a></h3>
            <p class="cart-item-unit">${formatPrice(item.price)} each</p>
          </div>
          <div class="qty-controls" aria-label="Quantity for ${item.name}">
            <button type="button" class="qty-btn qty-dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span class="qty-num">${item.quantity}</span>
            <button type="button" class="qty-btn qty-inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
          <div class="cart-item-total">${formatPrice(item.price * item.quantity)}</div>
          <button type="button" class="btn btn-outline-danger btn-sm remove-btn" data-id="${item.id}">
            Remove
          </button>
        </article>`
      )
      .join("");
  }

  const itemCount = getCartItemCount();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery =
    subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  summaryCount.textContent = String(itemCount);
  summarySubtotal.textContent = formatPrice(subtotal);
  summaryDelivery.textContent =
    subtotal >= FREE_DELIVERY_THRESHOLD ? "Free" : formatPrice(delivery);
  summaryTotal.textContent = formatPrice(total);
}

function validateField(input, ruleKey) {
  const value = input.value.trim();
  const rule = CHECKOUT_RULES[ruleKey];
  const errorEl = document.getElementById(`error-${ruleKey}`);

  const valid = rule.regex.test(value);
  input.classList.remove("is-valid", "is-invalid");
  input.classList.add(valid ? "is-valid" : "is-invalid");
  errorEl.textContent = valid ? "" : rule.error;
  return valid;
}

function initCartPage() {
  renderCart();

  const itemsContainer = document.getElementById("cart-items");
  const checkoutForm = document.getElementById("checkout-form");
  const confirmationBox = document.getElementById("order-confirmation");
  const cartError = document.getElementById("error-cart");

  const fields = {
    name: document.getElementById("customer-name"),
    email: document.getElementById("customer-email"),
    phone: document.getElementById("customer-phone"),
    address: document.getElementById("customer-address"),
  };

  itemsContainer.addEventListener("click", (event) => {
    const decBtn = event.target.closest(".qty-dec");
    const incBtn = event.target.closest(".qty-inc");
    const removeBtn = event.target.closest(".remove-btn");

    if (decBtn) {
      changeCartQuantity(decBtn.getAttribute("data-id"), -1);
      renderCart();
    } else if (incBtn) {
      changeCartQuantity(incBtn.getAttribute("data-id"), 1);
      renderCart();
    } else if (removeBtn) {
      removeFromCart(removeBtn.getAttribute("data-id"));
      renderCart();
    }

    if (cart.length > 0) {
      cartError.textContent = "";
    }
  });

  Object.entries(fields).forEach(([key, input]) => {
    input.addEventListener("input", () => validateField(input, key));
  });

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    confirmationBox.hidden = true;

    const results = Object.entries(fields).map(([key, input]) =>
      validateField(input, key)
    );
    const formValid = results.every(Boolean);

    if (cart.length === 0) {
      cartError.textContent = "Your cart is empty. Add at least one product before checking out.";
      return;
    }
    cartError.textContent = "";

    if (!formValid) return;

    const orderedItems = getCartItemCount();
    const totalText = document.getElementById("summary-total").textContent;
    const customerName = fields.name.value.trim();
    const customerEmail = fields.email.value.trim();

    cart = [];
    saveCart();
    updateHeaderCartCount();
    renderCart();

    checkoutForm.reset();
    Object.values(fields).forEach((input) => {
      input.classList.remove("is-valid", "is-invalid");
    });

    confirmationBox.hidden = false;
    confirmationBox.innerHTML = "";
    const heading = document.createElement("h3");
    heading.textContent = "Order Confirmed";
    const details = document.createElement("p");
    details.className = "mb-0";
    details.textContent = `Thank you, ${customerName}! Your order for ${orderedItems} item(s) totaling ${totalText} has been placed. Confirmation details were sent to ${customerEmail}.`;
    confirmationBox.appendChild(heading);
    confirmationBox.appendChild(details);
  });
}

/* ---------------- Bootstrap ---------------- */

function bootstrap() {
  updateHeaderCartCount();
  const page = document.body.getAttribute("data-page");

  if (page === "home") {
    initHomePage();
  } else if (page === "product") {
    initProductPage();
  } else if (page === "cart") {
    initCartPage();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
