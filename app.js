// Featured Products
const featuredProducts = [
    {
        id: 101,
        name: "Wireless Noise-Cancelling Headphones",
        price: 129.99,
        category: "Electronics",
        rating: 4.7,
        badge: "Best Seller",
        image: "https://via.placeholder.com/200?text=Headphones"
    },
    {
        id: 102,
        name: "Smart Fitness Watch",
        price: 89.99,
        category: "Electronics",
        rating: 4.5,
        badge: "Trending",
        image: "https://via.placeholder.com/200?text=Smart+Watch"
    },
    {
        id: 103,
        name: "Portable Bluetooth Speaker",
        price: 49.99,
        category: "Electronics",
        rating: 4.6,
        badge: "Top Rated",
        image: "https://via.placeholder.com/200?text=Speaker"
    },
    {
        id: 104,
        name: "Ergonomic Office Chair",
        price: 199.99,
        category: "Home",
        rating: 4.4,
        badge: "Limited Deal",
        image: "https://via.placeholder.com/200?text=Office+Chair"
    }
];

// All Products
const allProducts = [
    ...featuredProducts,
    {
        id: 105,
        name: "Laptop Backpack",
        price: 39.99,
        category: "Accessories",
        rating: 4.3,
        image: "https://via.placeholder.com/200?text=Backpack"
    },
    {
        id: 106,
        name: "Stainless Steel Water Bottle",
        price: 19.99,
        category: "Home",
        rating: 4.8,
        image: "https://via.placeholder.com/200?text=Water+Bottle"
    },
    {
        id: 107,
        name: "Wireless Mouse",
        price: 24.99,
        category: "Electronics",
        rating: 4.2,
        image: "https://via.placeholder.com/200?text=Mouse"
    },
    {
        id: 108,
        name: "LED Desk Lamp",
        price: 34.99,
        category: "Home",
        rating: 4.6,
        image: "https://via.placeholder.com/200?text=Desk+Lamp"
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Utility: Generate star ratings
function getStars(rating) {
    const fullStars = "★".repeat(Math.round(rating));
    const emptyStars = "☆".repeat(5 - Math.round(rating));
    return `${fullStars} (${rating})`;
}

// Display Featured Products
function displayFeaturedProducts() {
    const container = document.getElementById("featured-products");
    container.innerHTML = "";

    featuredProducts.forEach(product => {
        container.appendChild(createProductCard(product, true));
    });
}

// Display All Products
function displayProducts(products) {
    const container = document.getElementById("product-list");
    container.innerHTML = "";

    products.forEach(product => {
        container.appendChild(createProductCard(product));
    });
}

// Create Product Card
function createProductCard(product, isFeatured = false) {
    const card = document.createElement("div");
    card.className = "product";

    card.innerHTML = `
        ${isFeatured && product.badge ? `<span class="badge">${product.badge}</span>` : ""}
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <div class="rating">${getStars(product.rating)}</div>
        <div class="price">$${product.price.toFixed(2)}</div>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    return card;
}

// Add to Cart
function addToCart(id) {
    const product = allProducts.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
}

// Update Cart UI
function updateCartUI() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} - $${item.price.toFixed(2)} x ${item.quantity}
            <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(li);
    });

    cartCount.textContent = count;
    cartTotal.textContent = total.toFixed(2);
}

// Remove from Cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

// Save Cart to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Toggle Cart Sidebar
function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("open");
}

// Search and Category Filtering
function filterProducts() {
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    const filtered = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = category === "all" || product.category === category;
        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

// Event Listeners
document.getElementById("searchInput").addEventListener("input", filterProducts);
document.getElementById("categoryFilter").addEventListener("change", filterProducts);

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Thank you for your purchase!");
    cart = [];
    saveCart();
    updateCartUI();
}

// Initialize App
displayFeaturedProducts();
displayProducts(allProducts);
updateCartUI();