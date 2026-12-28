/**
 * Assignment 4 — Brandless Store Frontend
 * Connects to the real Node.js/Express + MongoDB REST API via fetch().
 * Handles products, JWT authentication (login/register/logout), cart, and protected orders.
 */

const CART_STORAGE_KEY = "brandless_cart";
const TOKEN_STORAGE_KEY = "brandless_token";
const USER_STORAGE_KEY = "brandless_user";
const FREE_DELIVERY_THRESHOLD = 3000;
const DELIVERY_FEE = 200;

// Use relative /api when served directly by the Express server; fall back to localhost:5000 if opened via Live Server or file://
const API_BASE =
  window.location.protocol === "file:" ||
  window.location.port === "5500" ||
  window.location.port === "5501"
    ? "http://localhost:5000/api"
    : "/api";

let cart = loadJSON(CART_STORAGE_KEY, []);
if (!Array.isArray(cart)) cart = [];
let catalogProducts = [];

/* ---------------- Storage & Helpers ---------------- */

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}

function getToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

function getCurrentUser() {
  return loadJSON(USER_STORAGE_KEY, null);
}

function setAuth(token, user) {
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage errors
  }
}

function clearAuth() {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

function saveCart() {
  saveJSON(CART_STORAGE_KEY, cart);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPrice(amount) {
  return `Rs. ${Number(amount).toLocaleString("en-PK")}`;
}

function getCartItemCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getSafeNextUrl() {
  const params = new URLSearchParams(window.location.search);
  const next = params.get("next") || "";
  const allowed = new Set(["index.html", "product.html", "cart.html"]);
  return allowed.has(next) ? next : "index.html";
}

/* ---------------- Header UI ---------------- */

function updateHeaderCartCount() {
  const countEl = document.getElementById("cart-count");
  if (countEl) {
    countEl.textContent = String(getCartItemCount());
  }
}

function renderAuthNav() {
  const authNav = document.getElementById("auth-nav");
  if (!authNav) return;

  const user = getCurrentUser();
  const token = getToken();

  if (user && token) {
    const firstName = user.name ? user.name.trim().split(/\s+/)[0] : "Account";
    authNav.innerHTML = "";

    const greeting = document.createElement("span");
    greeting.className = "auth-user";
    greeting.textContent = `Hi, ${firstName}`;

    const logoutBtn = document.createElement("button");
    logoutBtn.type = "button";
    logoutBtn.className = "btn-logout";
    logoutBtn.textContent = "Logout";
    logoutBtn.addEventListener("click", () => {
      clearAuth();
      renderAuthNav();
      if (document.body.getAttribute("data-page") === "cart") {
        updateCheckoutAuthState();
        hideOrderHistory();
      } else {
        window.location.href = "index.html";
      }
    });

    authNav.appendChild(greeting);
    authNav.appendChild(logoutBtn);
  } else {
    authNav.innerHTML = `<a href="login.html">Login</a><a href="register.html">Register</a>`;
  }
}

/* ---------------- API Helpers ---------------- */

async function apiRequest(path, options = {}) {
  const headers = {
    ...(options.headers || {}),
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return data;
}

async function verifySession() {
  const token = getToken();
  if (!token) return;

  try {
    const data = await apiRequest("/auth/me");
    if (data && data.user) {
      setAuth(token, data.user);
      renderAuthNav();
    }
  } catch (err) {
    if (err.status === 401) {
      clearAuth();
      renderAuthNav();
    }
  }
}

/* ---------------- Cart Mutations ---------------- */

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
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt)}">
          <h3>${escapeHtml(product.name)}</h3>
          <p class="card-price">${formatPrice(product.price)}</p>
          <div class="card-actions">
            <button type="button" class="btn btn-dark btn-sm add-to-cart-btn" data-id="${escapeHtml(product.id)}">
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
    catalogProducts = await apiRequest("/products");
    renderProductGrid(catalogProducts);
  } catch (err) {
    if (countLabel) countLabel.textContent = "Could not load products";
    if (grid) {
      grid.innerHTML = `
        <div class="col-12">
          <div class="status-box">
            Unable to reach the backend API (<code>${escapeHtml(API_BASE)}/products</code>). Make sure MongoDB and the Express server are running.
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
  const requestedId = params.get("id") || "kitchen-towel";
  const detailContainer = document.getElementById("product-detail");
  const errorBox = document.getElementById("product-error");

  let product;
  try {
    product = await apiRequest(`/products/${encodeURIComponent(requestedId)}`);
  } catch (err) {
    if (detailContainer) detailContainer.hidden = true;
    if (errorBox) {
      errorBox.hidden = false;
      errorBox.textContent =
        err.status === 404
          ? "Product not found."
          : "Unable to load product details. Make sure the backend server is running.";
    }
    console.error(err);
    return;
  }

  document.title = `${product.name} | Brandless Store`;
  document.getElementById("detail-img").src = product.image;
  document.getElementById("detail-img").alt = product.alt;
  document.getElementById("detail-category").textContent = product.category;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-price").textContent = formatPrice(product.price);
  document.getElementById("detail-description").textContent = product.description;

  const specsList = document.getElementById("detail-specs");
  specsList.innerHTML = (product.specs || [])
    .map((spec) => `<li>${escapeHtml(spec)}</li>`)
    .join("");

  const addButton = document.getElementById("detail-add-btn");
  const quantitySelect = document.getElementById("quantity");
  const feedback = document.getElementById("detail-feedback");

  addButton.addEventListener("click", () => {
    const qty = Number.parseInt(quantitySelect.value, 10) || 1;
    addToCart(product, qty);

    feedback.hidden = false;
    feedback.innerHTML = `Added ${qty} × <strong>${escapeHtml(product.name)}</strong> to cart. <a href="cart.html">View Cart →</a>`;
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
        <article class="cart-item" data-id="${escapeHtml(item.id)}">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
          <div class="cart-item-info">
            <h3><a href="product.html?id=${encodeURIComponent(item.id)}">${escapeHtml(item.name)}</a></h3>
            <p class="cart-item-unit">${formatPrice(item.price)} each</p>
          </div>
          <div class="qty-controls" aria-label="Quantity for ${escapeHtml(item.name)}">
            <button type="button" class="qty-btn qty-dec" data-id="${escapeHtml(item.id)}" aria-label="Decrease quantity">−</button>
            <span class="qty-num">${item.quantity}</span>
            <button type="button" class="qty-btn qty-inc" data-id="${escapeHtml(item.id)}" aria-label="Increase quantity">+</button>
          </div>
          <div class="cart-item-total">${formatPrice(item.price * item.quantity)}</div>
          <button type="button" class="btn btn-outline-danger btn-sm remove-btn" data-id="${escapeHtml(item.id)}">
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

function updateCheckoutAuthState() {
  const notice = document.getElementById("checkout-auth-notice");
  const placeOrderBtn = document.getElementById("place-order-btn");
  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");

  const user = getCurrentUser();
  const loggedIn = Boolean(user && getToken());

  if (notice) notice.hidden = loggedIn;
  if (placeOrderBtn) {
    placeOrderBtn.textContent = loggedIn ? "Place Order" : "Login Required to Place Order";
  }

  if (loggedIn && nameInput && !nameInput.value) {
    nameInput.value = user.name || "";
  }
  if (loggedIn && emailInput && !emailInput.value) {
    emailInput.value = user.email || "";
  }
}

function hideOrderHistory() {
  const section = document.getElementById("order-history-section");
  const list = document.getElementById("order-history-list");
  if (section) section.hidden = true;
  if (list) list.innerHTML = "";
}

async function loadOrderHistory() {
  if (!getToken()) {
    hideOrderHistory();
    return;
  }

  const section = document.getElementById("order-history-section");
  const list = document.getElementById("order-history-list");
  if (!section || !list) return;

  try {
    const orders = await apiRequest("/orders");
    if (!Array.isArray(orders) || orders.length === 0) {
      section.hidden = true;
      return;
    }

    section.hidden = false;
    list.innerHTML = orders
      .map((order) => {
        const itemSummary = order.items
          .map((item) => `${escapeHtml(item.name)} × ${item.quantity}`)
          .join(", ");
        const dateText = order.createdAt
          ? new Date(order.createdAt).toLocaleString("en-PK")
          : "";
        return `
          <article class="order-history-card">
            <div class="order-history-top">
              <span>Order #${escapeHtml(order.id.slice(-8).toUpperCase())}</span>
              <span class="order-status-badge">${escapeHtml(order.status)}</span>
            </div>
            <div class="order-history-meta">${escapeHtml(dateText)}</div>
            <div>${itemSummary}</div>
            <div class="mt-1"><strong>Total: ${formatPrice(order.total)}</strong></div>
          </article>`;
      })
      .join("");
  } catch (err) {
    if (err.status === 401) {
      clearAuth();
      renderAuthNav();
      updateCheckoutAuthState();
      hideOrderHistory();
    }
  }
}

function initCartPage() {
  renderCart();
  updateCheckoutAuthState();
  loadOrderHistory();

  const itemsContainer = document.getElementById("cart-items");
  const checkoutForm = document.getElementById("checkout-form");
  const confirmationBox = document.getElementById("order-confirmation");
  const cartError = document.getElementById("error-cart");
  const placeOrderBtn = document.getElementById("place-order-btn");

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

  checkoutForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    confirmationBox.hidden = true;

    if (!getToken()) {
      cartError.textContent = "Please log in or create an account before placing an order.";
      updateCheckoutAuthState();
      return;
    }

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

    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = "Placing order...";

    try {
      const payload = {
        items: cart.map((item) => ({ id: item.id, quantity: item.quantity })),
        shipping: {
          name: fields.name.value.trim(),
          email: fields.email.value.trim(),
          phone: fields.phone.value.trim(),
          address: fields.address.value.trim(),
        },
      };

      const data = await apiRequest("/orders", {
        method: "POST",
        body: payload,
      });

      const order = data.order;
      const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

      cart = [];
      saveCart();
      updateHeaderCartCount();
      renderCart();

      checkoutForm.reset();
      Object.values(fields).forEach((input) => {
        input.classList.remove("is-valid", "is-invalid");
      });
      updateCheckoutAuthState();

      confirmationBox.hidden = false;
      confirmationBox.innerHTML = "";
      const heading = document.createElement("h3");
      heading.textContent = "Order Confirmed";
      const details = document.createElement("p");
      details.className = "mb-0";
      details.textContent = `Thank you, ${order.shipping.name}! Your order #${order.id.slice(-8).toUpperCase()} for ${itemCount} item(s) totaling ${formatPrice(order.total)} has been saved to the database.`;
      confirmationBox.appendChild(heading);
      confirmationBox.appendChild(details);

      loadOrderHistory();
    } catch (err) {
      if (err.status === 401) {
        clearAuth();
        renderAuthNav();
        updateCheckoutAuthState();
      }
      cartError.textContent = err.message || "Could not place order. Please try again.";
    } finally {
      placeOrderBtn.disabled = false;
      updateCheckoutAuthState();
    }
  });
}

/* ---------------- Login Page (login.html) ---------------- */

function initLoginPage() {
  const form = document.getElementById("login-form");
  const errorBox = document.getElementById("login-error");
  const submitBtn = document.getElementById("login-submit-btn");
  const toRegisterLink = document.getElementById("to-register-link");
  const nextUrl = getSafeNextUrl();

  if (toRegisterLink && nextUrl !== "index.html") {
    toRegisterLink.href = `register.html?next=${encodeURIComponent(nextUrl)}`;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorBox.hidden = true;

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    if (!email || !password) {
      errorBox.hidden = false;
      errorBox.textContent = "Please enter both your email and password.";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Signing in...";

    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: { email, password },
      });
      setAuth(data.token, data.user);
      window.location.href = nextUrl;
    } catch (err) {
      errorBox.hidden = false;
      errorBox.textContent = err.message || "Login failed. Please try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Login";
    }
  });
}

/* ---------------- Register Page (register.html) ---------------- */

function initRegisterPage() {
  const form = document.getElementById("register-form");
  const errorBox = document.getElementById("register-error");
  const submitBtn = document.getElementById("register-submit-btn");
  const toLoginLink = document.getElementById("to-login-link");
  const nextUrl = getSafeNextUrl();

  if (toLoginLink && nextUrl !== "index.html") {
    toLoginLink.href = `login.html?next=${encodeURIComponent(nextUrl)}`;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorBox.hidden = true;

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;
    const confirm = document.getElementById("register-confirm").value;

    if (!name || !email || !password) {
      errorBox.hidden = false;
      errorBox.textContent = "All fields are required.";
      return;
    }

    if (password.length < 6) {
      errorBox.hidden = false;
      errorBox.textContent = "Password must be at least 6 characters long.";
      return;
    }

    if (password !== confirm) {
      errorBox.hidden = false;
      errorBox.textContent = "Passwords do not match.";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Creating account...";

    try {
      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: { name, email, password },
      });
      setAuth(data.token, data.user);
      window.location.href = nextUrl;
    } catch (err) {
      errorBox.hidden = false;
      errorBox.textContent = err.message || "Registration failed. Please try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Create Account";
    }
  });
}

/* ---------------- Bootstrap ---------------- */

function bootstrap() {
  updateHeaderCartCount();
  renderAuthNav();
  verifySession();

  const page = document.body.getAttribute("data-page");
  if (page === "home") {
    initHomePage();
  } else if (page === "product") {
    initProductPage();
  } else if (page === "cart") {
    initCartPage();
  } else if (page === "login") {
    initLoginPage();
  } else if (page === "register") {
    initRegisterPage();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
