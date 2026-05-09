// Product Data Array
const products = [
    {
        id: 1,
        name: "POEDAGAR Phantom",
        price: 249.99,
        image: "images/imagewatch2.jpg"
    },
    {
        id: 2,
        name: "POEDAGAR Eclipse",
        price: 199.99,
        image: "images/imagewatch1.jpg"
    },
    {
        id: 3,
        name: "POEDAGAR Prestige",
        price: 299.99,
        image: "images/imagewatch3.jpg"
    },
    {
        id: 4,
        name: "POEDAGAR Vanguard",
        price: 349.99,
        image: "images/imagewatch4.jpg"
    }
];

// Cart State Array
let cart = [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartToggleBtn = document.getElementById('cart-toggle');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartBadge = document.getElementById('cart-badge');

// Initialize App
function init() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
}

// Dynamically Render Products
function renderProducts() {
    // Generate HTML string using map and template literals
    const productsHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');

    // Inject into DOM
    productGrid.innerHTML = productsHTML;
}

// Add Item to Cart
window.addToCart = function (productId) {
    // Find the product to add
    const productToAdd = products.find(p => p.id === productId);

    // Check if it already exists in the cart
    const existingCartItem = cart.find(item => item.id === productId);

    if (existingCartItem) {
        // Increment quantity using map and spread operator
        cart = cart.map(item =>
            item.id === productId
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );
    } else {
        // Add new item with quantity 1 using spread operator
        cart = [...cart, { ...productToAdd, quantity: 1 }];
    }

    animateCartBadge();
    updateCartUI();
};

// Remove Item from Cart
window.removeFromCart = function (productId) {
    // Filter out the item to be removed
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

// Update Cart User Interface
function updateCartUI() {
    // Calculate total quantity using reduce
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    // Calculate total price using reduce
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    // Update Badge Count
    cartBadge.textContent = totalItems;

    // Hide badge if empty
    if (totalItems === 0) {
        cartBadge.style.display = 'none';
    } else {
        cartBadge.style.display = 'flex';
    }

    // Update Total Price Display
    cartTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;

    // Render Cart Items List
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is currently empty.</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-qty">Qty: ${item.quantity}</div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})" aria-label="Remove item">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
}

// Animate Cart Badge on Add
function animateCartBadge() {
    // Remove class to reset animation
    cartBadge.classList.remove('bump');

    // Trigger reflow to restart animation
    void cartBadge.offsetWidth;

    // Add class to play animation
    cartBadge.classList.add('bump');
}

// Setup Global Event Listeners
function setupEventListeners() {
    // Open Cart Sidebar
    cartToggleBtn.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });

    // Close Cart function
    const closeCart = () => {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    };

    // Event listeners to close cart
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
}

// Boot up the application when DOM is ready
document.addEventListener('DOMContentLoaded', init);
