        // Product Database
const products = [
    { id: 1, name: "Signature Wool Coat", brand: "GUCCI", price: 12999, oldPrice: 18999, image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&h=500&fit=crop", badge: "New" },
    { id: 2, name: "Italian Leather Jacket", brand: "PRADA", price: 24999, oldPrice: 35999, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop", badge: "Limited" },
    { id: 3, name: "Cashmere Sweater", brand: "LORO PIANA", price: 18999, oldPrice: 27999, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop", badge: "Sale" },
    { id: 4, name: "Slim Fit Jeans", brand: "DIOR", price: 15999, oldPrice: 22999, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop", badge: "Trending" },
    { id: 5, name: "Silk Tie Set", brand: "VERSACE", price: 8999, oldPrice: 14999, image: "https://images.unsplash.com/photo-1589756823695-278bc923f962?w=400&h=500&fit=crop", badge: "" },
    { id: 6, name: "Monk Strap Shoes", brand: "FERRAGAMO", price: 21999, oldPrice: 32999, image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400&h=500&fit=crop", badge: "New" },
    { id: 7, name: "Wool Blazer", brand: "ARMANI", price: 27999, oldPrice: 39999, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=500&fit=crop", badge: "Premium" },
    { id: 8, name: "Designer Watch", brand: "CARTIER", price: 45999, oldPrice: 65999, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=500&fit=crop", badge: "Luxury" }
];

const categories = [
    { name: "Coats & Jackets", image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&h=400&fit=crop" },
    { name: "Shirts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop" },
    { name: "Footwear", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop" },
    { name: "Accessories", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop" }
];

const brands = [
    { name: "GUCCI", items: 45 },
    { name: "PRADA", items: 38 },
    { name: "DIOR", items: 52 },
    { name: "VERSACE", items: 31 }
];

// State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// ── Helpers ──────────────────────────────────────────────

function validatePassword(password) {
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasNumber = /\d/.test(password);
    return hasSpecial && hasNumber;
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-check-circle" style="margin-right:8px;"></i>${message}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

// ── Auth Modal helpers ────────────────────────────────────

function openAuthModal() {
    document.getElementById('authModal').classList.add('active');
    showAuthPanel('loginForm');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
}

// Shows only the requested panel, hides all others
function showAuthPanel(panelId) {
    ['loginForm', 'signupForm', 'forgotForm', 'resetForm'].forEach(id => {
        document.getElementById(id).style.display = id === panelId ? 'block' : 'none';
    });
}

function updateAuthUI() {
    const authIcon = document.getElementById('authIcon');
    if (currentUser) {
        authIcon.innerHTML = `<i class="fas fa-user-check"></i>`;
        authIcon.style.color = 'var(--primary)';
    } else {
        authIcon.innerHTML = `<i class="far fa-user"></i>`;
        authIcon.style.color = 'var(--text-light)';
    }
}

// ── Demo account ─────────────────────────────────────────

function createDemoAccount() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (!users.find(u => u.email === 'demo@elite.com')) {
        users.push({ name: 'Demo User', email: 'demo@elite.com', password: 'Demo@123', phone: '9876543210' });
        localStorage.setItem('users', JSON.stringify(users));
    }
}

// ── Cart ─────────────────────────────────────────────────

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cartItems');
    const totalSpan = document.getElementById('cartTotal');
    const cartCountSpan = document.getElementById('cartCount');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<div style="text-align:center;padding:2rem;color:#888;">Your cart is empty</div>';
        totalSpan.innerText = '₹0';
        cartCountSpan.innerText = '0';
        return;
    }

    let total = 0;
    container.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        total += product.price * item.quantity;
        return `
        <div class="cart-item">
          <div class="cart-item-img"><img src="${product.image}" alt=""></div>
          <div class="cart-item-details">
            <div class="cart-item-name">${product.name}</div>
            <div class="cart-item-price">₹${product.price.toLocaleString()}</div>
            <div class="cart-item-qty">
              <button onclick="updateQuantity(${item.id}, -1)">-</button>
              <span>${item.quantity}</span>
              <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
          </div>
        </div>`;
    }).join('');

    totalSpan.innerText = `₹${total.toLocaleString()}`;
    cartCountSpan.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
}

window.updateQuantity = function (id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
        saveCart();
        showToast(delta > 0 ? 'Quantity updated' : 'Item removed');
    }
};

function addToCart(productId) {
    if (!currentUser) {
        showToast('Please login first');
        openAuthModal();
        return;
    }
    const existing = cart.find(i => i.id === productId);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    saveCart();
    showToast('Added to cart!');
}

// ── Render ────────────────────────────────────────────────

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    grid.innerHTML = products.map(product => `
      <div class="product-card">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}">
          ${product.badge ? `<div class="product-badge ${product.badge === 'Sale' ? 'sale' : ''}">${product.badge}</div>` : ''}
          <div class="product-overlay">
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
          </div>
        </div>
        <div class="product-info">
          <div class="product-brand">${product.brand}</div>
          <div class="product-name">${product.name}</div>
          <div class="product-price">
            <span class="current-price">₹${product.price.toLocaleString()}</span>
            <span class="old-price">₹${product.oldPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>`).join('');
}

function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    if (!grid) return;
    grid.innerHTML = categories.map(cat => `
      <div class="category-card">
        <img src="${cat.image}" alt="${cat.name}">
        <div class="category-overlay">
          <h3 class="category-title">${cat.name}</h3>
        </div>
      </div>`).join('');
}

function renderBrands() {
    const grid = document.getElementById('brandsGrid');
    if (!grid) return;
    grid.innerHTML = brands.map(brand => `
      <div class="product-card" style="text-align:center;padding:2rem;">
        <div style="font-size:2rem;color:var(--primary);margin-bottom:1rem;">
          <i class="fas fa-crown"></i>
        </div>
        <h3 style="color:var(--primary);margin-bottom:0.5rem;">${brand.name}</h3>
        <p style="color:var(--text-muted);">${brand.items}+ Collections</p>
      </div>`).join('');
}

// ── Page navigation ───────────────────────────────────────

function showPage(page) {
    document.getElementById('homeSection').style.display      = page === 'home'       ? 'block' : 'none';
    document.getElementById('shopSection').style.display      = page === 'shop'       ? 'block' : 'none';
    document.getElementById('categoriesSection').style.display = page === 'categories' ? 'block' : 'none';
    document.getElementById('brandsSection').style.display    = page === 'brands'     ? 'block' : 'none';

    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.querySelectorAll(`.nav-link[data-page="${page}"]`).forEach(link => link.classList.add('active'));
}

// ── Auth event listeners ──────────────────────────────────

// Login
document.getElementById('doLogin').addEventListener('click', () => {
    const email    = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const users    = JSON.parse(localStorage.getItem('users')) || [];
    const user     = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateAuthUI();
        closeAuthModal();
        showToast(`Welcome back, ${user.name}!`);
        document.getElementById('loginEmail').value    = '';
        document.getElementById('loginPassword').value = '';
    } else {
        showToast('Invalid email or password');
    }
});

// Signup
document.getElementById('doSignup').addEventListener('click', () => {
    const name     = document.getElementById('signupName').value.trim();
    const email    = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const phone    = document.getElementById('signupPhone').value.trim();

    if (!name || !email || !password || !phone) { showToast('Please fill all fields'); return; }
    if (!validatePassword(password)) { showToast('Password must have 1 special character and 1 number'); return; }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(u => u.email === email)) { showToast('Email already exists'); return; }

    const newUser = { name, email, password, phone };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    updateAuthUI();
    closeAuthModal();
    showToast('Account created successfully!');

    document.getElementById('signupName').value     = '';
    document.getElementById('signupEmail').value    = '';
    document.getElementById('signupPassword').value = '';
    document.getElementById('signupPhone').value    = '';
});

// Switch panels
document.getElementById('showSignup').addEventListener('click',   () => showAuthPanel('signupForm'));
document.getElementById('showLogin').addEventListener('click',    () => showAuthPanel('loginForm'));
document.getElementById('showForgot').addEventListener('click',   () => {
    document.getElementById('forgotEmail').value = '';
    showAuthPanel('forgotForm');
});
document.getElementById('backToLogin').addEventListener('click',  () => showAuthPanel('loginForm'));
document.getElementById('backToLogin2').addEventListener('click', () => showAuthPanel('loginForm'));

// Forgot — Step 1: verify email
document.getElementById('doForgot').addEventListener('click', () => {
    const email = document.getElementById('forgotEmail').value.trim();
    if (!email) { showToast('Please enter your email address'); return; }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user  = users.find(u => u.email === email);

    if (!user) { showToast('No account found with this email'); return; }

    document.getElementById('resetEmail').value = email;
    document.getElementById('resetNewPassword').value     = '';
    document.getElementById('resetConfirmPassword').value = '';
    showAuthPanel('resetForm');
    showToast('Email verified! Set your new password.');
});

// Reset — Step 2: save new password
document.getElementById('doReset').addEventListener('click', () => {
    const email           = document.getElementById('resetEmail').value;
    const newPassword     = document.getElementById('resetNewPassword').value;
    const confirmPassword = document.getElementById('resetConfirmPassword').value;

    if (!newPassword || !confirmPassword) { showToast('Please fill both password fields'); return; }
    if (!validatePassword(newPassword))   { showToast('Password must have 1 special character and 1 number'); return; }
    if (newPassword !== confirmPassword)  { showToast('Passwords do not match'); return; }

    const users     = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.email === email);
    if (userIndex === -1) { showToast('Something went wrong. Please try again.'); return; }

    users[userIndex].password = newPassword;
    localStorage.setItem('users', JSON.stringify(users));

    showToast('Password updated successfully! Please sign in.');
    showAuthPanel('loginForm');
    document.getElementById('resetNewPassword').value     = '';
    document.getElementById('resetConfirmPassword').value = '';
});

// Auth icon — login / logout
document.getElementById('authIcon').addEventListener('click', () => {
    if (currentUser) {
        if (confirm(`Logged in as ${currentUser.name}\nDo you want to logout?`)) {
            localStorage.removeItem('currentUser');
            currentUser = null;
            updateAuthUI();
            showToast('Logged out successfully');
        }
    } else {
        openAuthModal();
    }
});

// Cart
document.getElementById('cartIcon').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.add('open');
});
document.querySelector('.close-cart').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.remove('open');
});

// Close modal buttons
document.querySelectorAll('.close-modal').forEach(el => {
    el.addEventListener('click', closeAuthModal);
});

// Nav links
document.getElementById('shopBtn').addEventListener('click', () => showPage('shop'));
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const page = e.target.getAttribute('data-page');
        if (page) showPage(page);
    });
});

// Checkout
document.getElementById('proceedCheckout').addEventListener('click', () => {
    if (cart.length === 0) { showToast('Your cart is empty'); return; }
    if (!currentUser) { showToast('Please login first'); openAuthModal(); return; }

    let total = 0;
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        total += product.price * item.quantity;
    });

    showToast(`Order placed! Total: ₹${total.toLocaleString()}`);
    cart = [];
    saveCart();
    document.getElementById('cartSidebar').classList.remove('open');
});

// Close on outside click
window.addEventListener('click', (e) => {
    if (e.target === document.getElementById('authModal')) closeAuthModal();
    if (e.target === document.getElementById('cartSidebar')) {
        document.getElementById('cartSidebar').classList.remove('open');
    }
});

// ── Init ──────────────────────────────────────────────────
createDemoAccount();
renderProducts();
renderCategories();
renderBrands();
updateCartUI();
updateAuthUI();
showPage('home');