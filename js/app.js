// Lab 4 - Connecting the Storefront to Supabase
// Ali Mohammed - 202111321

// Supabase client
const SUPABASE_URL = "https://nzvoeyvmcmdosalzbjac.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im56dm9leXZtY21kb3NhbHpiamFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzOTM0NTcsImV4cCI6MjExMTk2OTQ1N30.bdkCYOsZXwkOOdcvZSZJw02i4oKeLIw5GRMFXpZ0xME";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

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
                <button ${prod.stock === 0 ? "disabled" : ""}>Add to Cart</button>
                <p><a href="product-detail.html?id=${prod.id}">View details</a></p>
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
        id: p.product_id,
        name: p.name,
        category: p.category.category_name,
        price: p.price,
        stock: p.stock,
        image: productImages[p.name]
    }));

    renderProducts(products);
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
