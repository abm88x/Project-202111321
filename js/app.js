// Lab 2 - JavaScript and Dynamic Product Catalogue
// Ali Mohammed - 202111321

// 1. Product dataset (17 products, 3 categories)
const products = [
    { id: 1,  name: "Business Laptop", category: "Computers",   price: 3499, stock: 10, image: "images/laptop.jpg" },
    { id: 2,  name: "iPhone 17",       category: "Phones",      price: 3999, stock: 25 },
    { id: 3,  name: "Camera Device",   category: "Accessories", price: 4499, stock: 0,  image: "images/camera.jpg" },
    { id: 4,  name: "HP Laptop",       category: "Computers",   price: 2999, stock: 4 },
    { id: 5,  name: "Lenovo Laptop",   category: "Computers",   price: 2599, stock: 8 },
    { id: 6,  name: "Wireless Mouse",  category: "Accessories", price: 129,  stock: 25, image: "images/wireless mouse.jpg" },
    { id: 7,  name: "Keyboard",        category: "Accessories", price: 199,  stock: 3,  image: "images/gaming kay.jpg" },
    { id: 8,  name: "USB-C Cable",     category: "Accessories", price: 49,   stock: 20 },
    { id: 9,  name: "Headphones",      category: "Accessories", price: 299,  stock: 6,  image: "images/headphones.jpg" },
    { id: 10, name: "Smartphone",      category: "Phones",      price: 2499, stock: 0 },
    { id: 11, name: "iPhone 15",       category: "Phones",      price: 3299, stock: 5 },
    { id: 12, name: "Samsung Galaxy",  category: "Phones",      price: 2799, stock: 12, image: "images/phone.jpg" },
    { id: 13, name: "Google Pixel",    category: "Phones",      price: 2399, stock: 2 },
    { id: 14, name: "Tablet",          category: "Computers",   price: 1599, stock: 7 },
    { id: 15, name: "Webcam",          category: "Accessories", price: 179,  stock: 10 },
    { id: 16, name: "Gaming Monitor",  category: "Computers",   price: 1899, stock: 0 },
    { id: 17, name: "Power Bank",      category: "Accessories", price: 99,   stock: 1 }
];

// 2. Render function: builds the product cards from the array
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
            </div>`;
    });
}

// 3. Challenge: search + category + sort applied together
let searchTerm = "";
let selectedCategory = "All";
let sortOrder = "default";

function applyFilters() {
    // Filtering: keep only the products that match (removes items)
    let result = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm) &&
        (selectedCategory === "All" || p.category === selectedCategory)
    );

    // Sorting: change the order only (sort a copy, never the original array)
    result = [...result];
    if (sortOrder === "low-high") result.sort((a, b) => a.price - b.price);
    if (sortOrder === "high-low") result.sort((a, b) => b.price - a.price);

    renderProducts(result);
}

// Only run the catalogue code on the page that has the product list
if (document.getElementById("product-list")) {

    // Search box
    document.getElementById("search-box").addEventListener("input", e => {
        searchTerm = e.target.value.toLowerCase();
        applyFilters();
    });

    // Category filter buttons
    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedCategory = btn.dataset.category;
            applyFilters();
        });
    });

    // Price sort
    document.getElementById("sort-select").addEventListener("change", e => {
        sortOrder = e.target.value;
        applyFilters();
    });

    renderProducts(products);
}
