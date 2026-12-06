// Lab 4 - Connecting the Storefront to Supabase
// Ali Mohammed - 202111321

// Supabase client
const SUPABASE_URL = "https://nzvoeyvmcmdosalzbjac.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im56dm9leXZtY21kb3NhbHpiamFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzOTM0NTcsImV4cCI6MjExMTk2OTQ1N30.bdkCYOsZXwkOOdcvZSZJw02i4oKeLIw5GRMFXpZ0xME";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Lab 5 - Cart helper functions (localStorage)
function getCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(item => item.product_id === product.product_id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart(cart);
}

function removeFromCart(productId) {
    saveCart(getCart().filter(item => item.product_id !== productId));
}

function updateQuantity(productId, quantity) {
    quantity = Number(quantity);
    if (quantity <= 0) return removeFromCart(productId);
    const cart = getCart().map(item =>
        item.product_id === productId ? { ...item, quantity } : item
    );
    saveCart(cart);
}

// Lab 5 - Cart page
function renderCart() {
    const cart = getCart();
    const container = document.getElementById("cart-items");
    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        document.getElementById("subtotal").textContent = "0.00";
        return;
    }
    let subtotal = 0;
    container.innerHTML = cart.map(item => {
        subtotal += item.price * item.quantity;
        return `
            <div>
                <span>${item.name}</span>
                <input type="number" value="${item.quantity}"
                    onchange="updateQuantity(${item.product_id}, this.value); renderCart();">
                <span>AED ${(item.price * item.quantity).toFixed(2)}</span>
                <button onclick="removeFromCart(${item.product_id}); renderCart();">Remove</button>
            </div>`;
    }).join('');
    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
}

// Lab 6 - Go to checkout
function goToCheckout() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }
    window.location.href = "checkout.html";
}

// Lab 5 - Login state in the navbar
async function updateNavForAuth() {
    const { data: { user } } = await supabaseClient.auth.getUser();
    const navSlot = document.getElementById("auth-nav-slot");
    if (!navSlot) return;
    if (user) {
        navSlot.innerHTML = `<a href="orders.html">My Orders</a> <span>Hi, ${user.email}</span> <a href="#" onclick="logout()">Log out</a>`;
    } else {
        navSlot.innerHTML = `<a href="login.html">Login</a>`;
    }
}

async function logout() {
    await supabaseClient.auth.signOut();
    window.location.href = "index.html";
}

async function requireLogin() {
    const { data: { user } } = await supabaseClient.auth.getUser();
    if (!user) window.location.href = "login.html";
    return user;
}

updateNavForAuth();

// Products now come from the database (Lab 2 hard-coded array removed)
let products = [];

// Product pictures
const productImages = {
    "Dell Laptop": "images/laptop.jpg",
    "Camera Device": "images/camera.jpg",
    "Wireless Mouse": "images/wireless mouse.jpg",
    "Keyboard": "images/gaming kay.jpg",
    "Headphones": "images/headphones.jpg",
    "Samsung Galaxy": "images/phone.jpg",
    "Desktop PC": "images/desktop pc.jpg",
    "Gaming Monitor": "images/gaming monitor.jpg",
    "Google Pixel": "images/google pixel.jpg",
    "HP Laptop": "images/hp laptop.jpg",
    "Huawei Phone": "images/huawei phone.jpg",
    "iPhone 15": "images/iphone 15.jpg",
    "iPhone 17": "images/iphone 17.jpg",
    "Lenovo Laptop": "images/lenovo laptop.jpg",
    "Power Bank": "images/power bank.jpg",
    "Smartphone X": "images/smartphone x.jpg",
    "Tablet": "images/tablet.jpg",
    "USB-C Cable": "images/usb-c cable.jpg",
    "Webcam": "images/webcam.jpg",
    "Xiaomi Phone": "images/xiaomi phone.jpg"
};

// Render function from Lab 2
function renderProducts(list) {
    const container = document.getElementById("product-list");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No products match your search.</p>";
        return;
    }

    list.forEach(prod => {
        const stockLabel = prod.stock === 0 ? "Out of Stock"
            : prod.stock <= 5 ? "Low Stock" : "In Stock";
        const stockClass = prod.stock === 0 ? "out"
            : prod.stock <= 5 ? "low" : "in";
        const picture = prod.image
            ? `<img src="${prod.image}" alt="${prod.name}">`
            : `<div class="no-image">${prod.category}</div>`;

        container.innerHTML += `
            <div class="product">
                ${picture}
                <h3>${prod.name}</h3>
                <p>AED ${prod.price.toLocaleString()}</p>
                <p class="stock ${stockClass}">${stockLabel}</p>
                <button ${prod.stock === 0 ? "disabled" : ""} onclick='addToCart(${JSON.stringify(prod)})'>Add to Cart</button>
                <p><a href="product-detail.html?id=${prod.product_id}">View details</a></p>
            </div>`;
    });
}

// Search + category + sort (from Lab 2)
let searchTerm = "";
let selectedCategory = "All";
let sortOrder = "default";

function applyFilters() {
    let result = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm) &&
        (selectedCategory === "All" || p.category === selectedCategory)
    );

    result = [...result];
    if (sortOrder === "low-high") result.sort((a, b) => a.price - b.price);
    if (sortOrder === "high-low") result.sort((a, b) => b.price - a.price);

    renderProducts(result);
}

// Fetch products from the database
async function loadProducts() {
    const { data, error } = await supabaseClient
        .from("product")
        .select("*, category(category_name)")
        .order("name");

    if (error) {
        document.getElementById("product-list").innerHTML =
            `<p>Could not load products: ${error.message}</p>`;
        return;
    }

    products = data.map(p => ({
        product_id: p.product_id,
        name: p.name,
        category: p.category.category_name,
        price: p.price,
        stock: p.stock,
        image: productImages[p.name]
    }));

    renderProducts(products);
}

// Lab 9 - Smart product search (keyword scoring, no AI)
function scoreProduct(product, queryWords) {
    const text = `${product.name} ${product.description || ""} ${product.category || ""}`.toLowerCase();
    let score = 0;
    queryWords.forEach(word => {
        if (text.includes(word)) score += 1;
    });
    return score;
}

function extractMaxPrice(query) {
    const match = query.match(/under\s+(\d+)|below\s+(\d+)/i);
    if (!match) return null;
    return Number(match[1] || match[2]);
}

function smartSearch(query, products) {
    const maxPrice = extractMaxPrice(query);
    let candidates = maxPrice ? products.filter(p => p.price <= maxPrice) : products;

    const queryWords = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
    return candidates
        .map(p => ({ product: p, score: scoreProduct(p, queryWords) }))
        .filter(r => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
        .map(r => r.product);
}

if (document.getElementById("smart-search")) {
    document.getElementById("smart-search").addEventListener("input", async e => {
        const query = e.target.value;
        const resultsDiv = document.getElementById("smart-results");
        if (query.length < 3) { resultsDiv.innerHTML = ""; return; }

        const { data } = await supabaseClient.from("product").select("*, category(category_name)");
        const products = data.map(p => ({ ...p, category: p.category.category_name }));
        const matches = smartSearch(query, products);

        resultsDiv.innerHTML = matches.length
            ? matches.map(p => `<p>${p.name} — AED ${p.price} (${p.category})</p>`).join('')
            : "<p>No matches. Try different words.</p>";
    });
}

// Only run the catalogue code on the page that has the product list
if (document.getElementById("product-list")) {

    document.getElementById("search-box").addEventListener("input", e => {
        searchTerm = e.target.value.toLowerCase();
        applyFilters();
    });

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedCategory = btn.dataset.category;
            applyFilters();
        });
    });

    document.getElementById("sort-select").addEventListener("change", e => {
        sortOrder = e.target.value;
        applyFilters();
    });

    loadProducts(); // replaces the old renderProducts(products) call from Lab 2
}
