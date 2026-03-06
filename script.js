// Initialize Lucide Icons
lucide.createIcons();

const products = [

    { id: 1, name: "Alfredo Sins", price: 323, category: "Pizza", img: "images/AlfredoSins.jpg"},
    { id: 2, name: "KaBooty", price: 249, category: "Pizza", img: "images/KaBooty.jpg" },
    { id: 3, name: "OR-G", price: 449, category: "Pizza", img: "images/OR-G.jpg" },
    { id: 4, name: "PPniya", price: 359, category: "Pizza", img: "images/PPniya.jpg" },
    { id: 5, name: "Classic Cheeseburger", price: 189, category: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
    { id: 6, name: "Crispy Chicken Burger", price: 199, category: "Burgers", img: "https://images.unsplash.com/photo-1610614819513-58e34989848b?w=500" },
    { id: 7, name: "Iced Caramel Macchiato", price: 145, category: "Drinks", img: "https://images.unsplash.com/photo-1572286258217-40142c1c6a70?w=500" }
];

let cart = [];

function showDashboard() {
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('main-dashboard').classList.remove('hidden');
    renderProducts(products);
}

function showWelcome() {
    document.getElementById('main-dashboard').classList.add('hidden');
    document.getElementById('welcome-screen').classList.remove('hidden');
}

function renderProducts(items) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = items.map(item => `
        <div class="product-card">
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>₱${item.price.toFixed(2)}</p>
            <button class="add-btn" onclick="addToCart(${item.id})">+</button>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartUI();
}

function updateCartUI() {
    const cartContainer = document.getElementById('cart-items');
    const totalDisplay = document.getElementById('total-price');
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
    } else {
        cartContainer.innerHTML = cart.map((item, index) => `
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; background:#252A30; padding:10px; border-radius:8px;">
                <span>${item.name}</span>
                <span>₱${item.price}</span>
            </div>
        `).join('');
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalDisplay.innerText = `₱${total.toFixed(2)}`;
}

function filterCategory(cat) {
    document.getElementById('category-title').innerText = cat;
    const filtered = cat === 'All' ? products : products.filter(p => p.category === cat);
    renderProducts(filtered);
}

function checkout() {
    if (cart.length === 0) return alert("Add items first!");
    alert("Order Placed Successfully!");
    cart = [];
    updateCartUI();
    showWelcome();
}