"use strict";

// Product data: all product cards are generated from this array.
const products = [
  {
    id: 1,
    name: "AeroBook Pro 14",
    category: "laptops",
    price: 1199,
    oldPrice: 1399,
    emoji: "💻",
    desc: "A lightweight powerhouse with a vivid display and all-day battery life.",
    rating: 5,
    bg: "#e9e7f4",
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "Nova X Smartphone",
    category: "phones",
    price: 899,
    oldPrice: 999,
    emoji: "📱",
    desc: "Capture every detail with a brilliant camera and a stunning OLED screen.",
    rating: 5,
    bg: "#e3edf0",
    tag: "NEW",
  },
  {
    id: 3,
    name: "Studio Pro Max",
    category: "accessories",
    price: 249,
    oldPrice: 329,
    emoji: "🎧",
    desc: "Immersive high-fidelity audio with adaptive noise cancellation.",
    rating: 5,
    bg: "#eee8e2",
    tag: "POPULAR",
  },
  {
    id: 4,
    name: "Pulse Gaming Mouse",
    category: "gaming",
    price: 69,
    oldPrice: 89,
    emoji: "🖱️",
    desc: "Precision tracking, customizable controls and a featherlight design.",
    rating: 4,
    bg: "#e8e9e2",
    tag: "GAMER PICK",
  },
  {
    id: 5,
    name: "VisionBook Air",
    category: "laptops",
    price: 999,
    oldPrice: 1149,
    emoji: "🖥️",
    desc: "A sleek everyday laptop built for creativity, study and productivity.",
    rating: 5,
    bg: "#e8e9f3",
    tag: "LIMITED DEAL",
  },
  {
    id: 6,
    name: "Pixel One Phone",
    category: "phones",
    price: 649,
    oldPrice: 749,
    emoji: "📲",
    desc: "Smart performance, crisp photos and a battery that keeps up with you.",
    rating: 4,
    bg: "#f0e8e3",
    tag: "GREAT VALUE",
  },
  {
    id: 7,
    name: "Mechanical RGB Keyboard",
    category: "gaming",
    price: 119,
    oldPrice: 149,
    emoji: "⌨️",
    desc: "Tactile mechanical switches and customizable lighting for every setup.",
    rating: 5,
    bg: "#e5e7ed",
    tag: "TOP RATED",
  },
  {
    id: 8,
    name: "Everyday Smart Watch",
    category: "accessories",
    price: 179,
    oldPrice: 219,
    emoji: "⌚",
    desc: "Track your day, stay connected and keep your goals in sight.",
    rating: 4,
    bg: "#e8eee5",
    tag: "TRENDING",
  },
  {
    id: 9,
    name: "Pro Gaming Console",
    category: "gaming",
    price: 499,
    oldPrice: 599,
    emoji: "🎮",
    desc: "Next-level graphics, quick loading and unforgettable game nights.",
    rating: 5,
    bg: "#e8e5f1",
    tag: "HOT",
  },
  {
    id: 10,
    name: "UltraTab 11",
    category: "accessories",
    price: 429,
    oldPrice: 499,
    emoji: "📟",
    desc: "A bright, portable tablet for entertainment, notes and creativity.",
    rating: 4,
    bg: "#f0e8df",
    tag: "JUST IN",
  },
  {
    id: 11,
    name: "Creator Laptop 16",
    category: "laptops",
    price: 1599,
    oldPrice: 1799,
    emoji: "💻",
    desc: "Serious processing power and graphics for ambitious creative work.",
    rating: 5,
    bg: "#e4e9ef",
    tag: "PRO CHOICE",
  },
  {
    id: 12,
    name: "Wireless Sound Pods",
    category: "accessories",
    price: 89,
    oldPrice: 119,
    emoji: "🎵",
    desc: "Pocket-sized wireless audio with a comfortable all-day fit.",
    rating: 4,
    bg: "#eee8ec",
    tag: "DAILY ESSENTIAL",
  },
];

const $ = (selector) => document.querySelector(selector);
const productGrid = $("#productGrid");
const cartKey = "nexora_cart";
const usersKey = "nexora_users";
let activeCategory = "all";
let searchTerm = "";
let currentSort = "default";
let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
let users = JSON.parse(localStorage.getItem(usersKey)) || [
  { name: "Admin", email: "admin@gmail.com", password: "123456" },
];
let currentUser =
  JSON.parse(localStorage.getItem("nexora_currentUser")) || null;
let toastTimer;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function formatPrice(price) {
  return "$" + Number(price).toFixed(2);
}

function renderProducts() {
  let visibleProducts = products.filter(function (product) {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;
    const name = product.name.toLowerCase();
    const matchesSearch = name.indexOf(searchTerm) !== -1;
    return matchesCategory && matchesSearch;
  });

  if (currentSort === "low") visibleProducts.sort((a, b) => a.price - b.price);
  else if (currentSort === "high")
    visibleProducts.sort((a, b) => b.price - a.price);
  else if (currentSort === "name")
    visibleProducts.sort((a, b) => a.name.localeCompare(b.name));

  productGrid.innerHTML = "";
  visibleProducts.forEach(function (product) {
    const discount = Math.round((1 - product.price / product.oldPrice) * 100);
    const stars = "★".repeat(product.rating) + "☆".repeat(5 - product.rating);
    productGrid.innerHTML += `
      <article class="product-card">
        <div class="product-art" style="--art-bg:${product.bg}">
          <span class="product-tag">${product.tag}</span><span class="discount-tag">-${discount}%</span>
          <span class="product-emoji">${product.emoji}</span>
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3><p>${product.desc}</p>
          <div class="rating">${stars}<span>(${product.rating}.0)</span></div>
          <div class="product-price"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.oldPrice)}</del></div>
          <div class="product-actions">
            <button class="add-btn" data-add="${product.id}">Add to bag +</button>
            <button class="details-btn" data-details="${product.id}">View details</button>
          </div>
        </div>
      </article>`;
  });
  $("#emptyState").classList.toggle("hidden", visibleProducts.length !== 0);
}

$("#categoryList").addEventListener("click", function (event) {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document
    .querySelectorAll(".category-btn")
    .forEach((btn) => btn.classList.remove("active"));
  button.classList.add("active");
  renderProducts();
});

$("#searchInput").addEventListener("keyup", function (event) {
  searchTerm = event.target.value.toLowerCase().trim();
  renderProducts();
});

$("#sortSelect").addEventListener("change", function (event) {
  currentSort = event.target.value;
  renderProducts();
});

productGrid.addEventListener("click", function (event) {
  const addButton = event.target.closest("[data-add]");
  const detailButton = event.target.closest("[data-details]");
  if (addButton) addToCart(Number(addButton.dataset.add));
  if (detailButton) openProductDetails(Number(detailButton.dataset.details));
});

function openProductDetails(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  $("#productDetail").innerHTML = `
    <div class="detail-layout">
      <div class="detail-art" style="--art-bg:${product.bg}">${product.emoji}</div>
      <div class="detail-copy"><span class="product-category">${product.category}</span>
        <h2 id="detailName">${product.name}</h2><p>${product.desc}</p>
        <div class="rating"> ${"★".repeat(product.rating)}${"☆".repeat(5 - product.rating)} </div>
        <div class="product-price"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.oldPrice)}</del></div>
        <button class="btn btn-primary" id="detailAddBtn">Add to bag +</button>
      </div>
    </div>`;
  openModal("productModal");
  $("#detailAddBtn").addEventListener("click", () => addToCart(product.id));
}

function openModal(id) {
  $("#modalOverlay").classList.add("active");
  $("#" + id).classList.add("active");
}
function closeModal(id) {
  $("#" + id).classList.remove("active");
  if (
    !document.querySelector(".modal.active") &&
    !$("#cartDrawer").classList.contains("active")
  ) {
    $("#modalOverlay").classList.remove("active");
  }
}
document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => closeModal(button.dataset.close));
});
$("#modalOverlay").addEventListener("click", function () {
  document
    .querySelectorAll(".modal.active")
    .forEach((modal) => modal.classList.remove("active"));
  $("#cartDrawer").classList.remove("active");
  this.classList.remove("active");
});

function saveCart() {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  renderCart();
}
function addToCart(id) {
  if (!currentUser) {
    showToast("Please log in before adding products to your bag.");
    openAuth("login");
    return;
  }
  const product = products.find((item) => item.id === id);
  const existingItem = cart.find((item) => item.id === id);
  if (existingItem) existingItem.quantity++;
  else cart.push({ id: product.id, quantity: 1 });
  saveCart();
  showToast(product.name + " added to your bag.");
}
function renderCart() {
  const count = cart
    .map((item) => item.quantity)
    .reduce((sum, quantity) => sum + quantity, 0);
  const total = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  $("#cartCount").textContent = count;
  $("#drawerCount").textContent = "(" + count + ")";
  $("#cartTotal").textContent = formatPrice(total);
  $("#cartItems").innerHTML = "";
  if (cart.length === 0) {
    $("#cartItems").innerHTML =
      '<div class="cart-empty">Your bag is waiting for something good. ✳</div>';
    return;
  }
  cart.forEach((item) => {
    const product = products.find((p) => p.id === item.id);
    if (!product) return;
    $("#cartItems").innerHTML += `
      <div class="cart-row">
        <div class="cart-thumb" style="--art-bg:${product.bg}">${product.emoji}</div>
        <div><h4>${product.name}</h4><p>${formatPrice(product.price)}</p>
          <div class="qty-controls"><button data-decrease="${product.id}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-increase="${product.id}" aria-label="Increase quantity">+</button><button class="remove-item" data-remove="${product.id}">Remove</button></div>
        </div><strong>${formatPrice(product.price * item.quantity)}</strong>
      </div>`;
  });
}
$("#cartItems").addEventListener("click", function (event) {
  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  const remove = event.target.closest("[data-remove]");
  if (increase) {
    const item = cart.find((p) => p.id === Number(increase.dataset.increase));
    if (item) item.quantity++;
  }
  if (decrease) {
    const item = cart.find((p) => p.id === Number(decrease.dataset.decrease));
    if (item) item.quantity--;
    cart = cart.filter((item) => item.quantity > 0);
  }
  if (remove)
    cart = cart.filter((item) => item.id !== Number(remove.dataset.remove));
  saveCart();
});
function openCart() {
  $("#modalOverlay").classList.add("active");
  $("#cartDrawer").classList.add("active");
}
function closeCart() {
  $("#cartDrawer").classList.remove("active");
  if (!document.querySelector(".modal.active"))
    $("#modalOverlay").classList.remove("active");
}
$("#cartOpen").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#clearCartBtn").addEventListener("click", () => {
  cart = [];
  saveCart();
  showToast("Your bag has been cleared.");
});
$("#checkoutBtn").addEventListener("click", function () {
  if (!currentUser) {
    showToast("Please log in to continue to checkout.");
    closeCart();
    openAuth("login");
    return;
  }
  if (cart.length === 0) {
    showToast("Your cart is empty.");
    return;
  }
  cart = [];
  saveCart();
  closeCart();
  showToast("Thank you for your order!");
});

// Demo authentication. This is front-end-only and is not secure for real customer accounts.
function openAuth(tab) {
  closeCart();
  openModal("authModal");
  setAuthTab(tab);
}
$("#loginOpen").addEventListener("click", () => openAuth("login"));
function setAuthTab(tab) {
  document
    .querySelectorAll(".auth-tab")
    .forEach((button) =>
      button.classList.toggle("active", button.dataset.auth === tab),
    );
  $("#loginForm").classList.toggle("hidden", tab !== "login");
  $("#signupForm").classList.toggle("hidden", tab !== "signup");
  $("#authTitle").innerHTML =
    tab === "login"
      ? "Good to have you <em>here.</em>"
      : "Your next chapter <em>starts here.</em>";
}
document
  .querySelectorAll(".auth-tab")
  .forEach((button) =>
    button.addEventListener("click", () => setAuthTab(button.dataset.auth)),
  );
function updateUserUI() {
  $("#loginOpen").classList.toggle("hidden", !!currentUser);
  $("#userLabel").classList.toggle("hidden", !currentUser);
  $("#logoutBtn").classList.toggle("hidden", !currentUser);
  $("#userLabel").textContent = currentUser
    ? "Hi, " + currentUser.name.split(" ")[0]
    : "";
}
$("#loginForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const email = $("#loginEmail").value.trim().toLowerCase();
  const password = $("#loginPassword").value;
  const user = users.find(
    (item) => item.email.toLowerCase() === email && item.password === password,
  );
  if (!user) {
    $("#loginError").textContent = "Incorrect email or password.";
    return;
  }
  currentUser = { name: user.name, email: user.email };
  localStorage.setItem("nexora_currentUser", JSON.stringify(currentUser));
  updateUserUI();
  closeModal("authModal");
  this.reset();
  $("#loginError").textContent = "";
  showToast("Welcome back, " + user.name.split(" ")[0] + "!");
});
$("#signupForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = $("#signupName").value.trim();
  const email = $("#signupEmail").value.trim().toLowerCase();
  const password = $("#signupPassword").value;
  const error = $("#signupError");
  if (!name) {
    error.textContent = "Please enter your name.";
    return;
  }
  if (email.indexOf("@") === -1) {
    error.textContent = "Please enter a valid email.";
    return;
  }
  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return;
  }
  if (users.some((user) => user.email.toLowerCase() === email)) {
    error.textContent = "This email is already registered.";
    return;
  }
  users.push({ name, email, password });
  localStorage.setItem(usersKey, JSON.stringify(users));
  currentUser = { name, email };
  localStorage.setItem("nexora_currentUser", JSON.stringify(currentUser));
  updateUserUI();
  closeModal("authModal");
  this.reset();
  error.textContent = "";
  showToast("Account created. Welcome to NEXORA!");
});
$("#logoutBtn").addEventListener("click", function () {
  currentUser = null;
  localStorage.removeItem("nexora_currentUser");
  updateUserUI();
  showToast("You have logged out.");
});

// Dark mode preference.
if (localStorage.getItem("nexora_darkMode") === "true")
  document.body.classList.add("dark");
function updateThemeIcon() {
  $("#themeToggle").textContent = document.body.classList.contains("dark")
    ? "☀"
    : "☾";
}
$("#themeToggle").addEventListener("click", function () {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "nexora_darkMode",
    document.body.classList.contains("dark"),
  );
  updateThemeIcon();
});

// Mobile navigation.
$("#menuToggle").addEventListener("click", function () {
  const isOpen = $("#navLinks").classList.toggle("open");
  this.textContent = isOpen ? "×" : "☰";
  this.setAttribute("aria-expanded", String(isOpen));
});
$("#navLinks").addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    this.classList.remove("open");
    $("#menuToggle").textContent = "☰";
    $("#menuToggle").setAttribute("aria-expanded", "false");
  }
});

// Contact and newsletter forms.
$("#contactForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = $("#contactName").value.trim();
  const email = $("#contactEmail").value.trim();
  const message = $("#contactMessage").value.trim();
  if (!name || !email || email.indexOf("@") === -1 || !message) {
    $("#contactMessageStatus").textContent =
      "Please complete all fields with a valid email.";
    $("#contactMessageStatus").style.color = "#c16b6b";
    return;
  }
  $("#contactMessageStatus").textContent = "Message sent successfully.";
  $("#contactMessageStatus").style.color = "#4d9c53";
  this.reset();
});
$("#newsletterForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const email = $("#newsletterEmail").value.trim();
  if (!email || email.indexOf("@") === -1) {
    $("#newsletterStatus").textContent = "Please enter a valid email address.";
    return;
  }
  $("#newsletterStatus").textContent = "Thank you for subscribing!";
  this.reset();
});

// Countdown ends seven days from the first page visit.
let offerEnd = Number(localStorage.getItem("nexora_offerEnd"));
if (!offerEnd || offerEnd < Date.now()) {
  offerEnd = Date.now() + 7 * 24 * 60 * 60 * 1000;
  localStorage.setItem("nexora_offerEnd", String(offerEnd));
}
function updateCountdown() {
  const distance = Math.max(0, offerEnd - new Date().getTime());
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  $("#days").textContent = String(days).padStart(2, "0");
  $("#hours").textContent = String(hours).padStart(2, "0");
  $("#minutes").textContent = String(minutes).padStart(2, "0");
  $("#seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Initial page render.
renderProducts();
renderCart();
updateUserUI();
updateThemeIcon();
