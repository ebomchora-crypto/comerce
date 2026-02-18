// ─── CART LOGIC ──────────────────────────────────────────────────────────────

function getCart() {
    return JSON.parse(localStorage.getItem('maison_cart')) || [];
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}

function addToCart(product, size) {
    let cart = getCart();
    const existing = cart.find(item => item.id === product.id && item.size === size);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, size, quantity: 1 });
    }
    localStorage.setItem('maison_cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name} (Tam: ${size}) adicionado ao carrinho! 🛒`);
}

// ─── TOAST NOTIFICATION ──────────────────────────────────────────────────────

function showToast(msg) {
    let toast = document.getElementById('maison-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'maison-toast';
        toast.style.cssText = `
            position:fixed; bottom:30px; left:50%; transform:translateX(-50%) translateY(20px);
            background:#1a1a1a; color:#fff; padding:14px 28px; font-family:'Inter',sans-serif;
            font-size:0.85rem; font-weight:500; letter-spacing:0.5px; z-index:9999;
            opacity:0; transition:all 0.4s cubic-bezier(0.16,1,0.3,1); pointer-events:none;
            white-space:nowrap; box-shadow:0 8px 30px rgba(0,0,0,0.2);
        `;
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, 3000);
}

// ─── USER MENU ───────────────────────────────────────────────────────────────

function getUserInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function buildUserMenu() {
    // Get user info from localStorage (set after Supabase login)
    const userName = localStorage.getItem('maison_user_name') || 'Visitante';
    const userEmail = localStorage.getItem('maison_user_email') || 'Entre para acessar sua conta';
    const isLoggedIn = localStorage.getItem('maison_user_email') !== null;

    const menu = document.getElementById('side-menu');
    if (!menu) return;

    menu.innerHTML = `
        <div class="user-menu-header">
            <div class="user-avatar">${getUserInitials(userName)}</div>
            <div class="user-info">
                <span class="user-name">${userName}</span>
                <span class="user-email">${userEmail}</span>
            </div>
            <button id="close-menu" class="menu-close-btn">&times;</button>
        </div>

        <nav class="user-menu-nav">
            <a href="index.html" class="menu-link">
                <span class="menu-icon">🏠</span> Início
            </a>
            <a href="catalog.html" class="menu-link">
                <span class="menu-icon">🛍️</span> Catálogo
            </a>
            <a href="#" class="menu-link">
                <span class="menu-icon">📦</span> Meus Pedidos
            </a>
            <a href="#" class="menu-link">
                <span class="menu-icon">❤️</span> Favoritos
            </a>
            <a href="#" class="menu-link">
                <span class="menu-icon">👤</span> Minha Conta
            </a>
            <a href="#" class="menu-link">
                <span class="menu-icon">💬</span> Suporte
            </a>
        </nav>

        <div class="user-menu-footer">
            ${isLoggedIn
            ? `<button class="menu-logout-btn" onclick="logoutUser()">Sair da conta</button>`
            : `<button class="menu-logout-btn menu-login-btn" onclick="window.location.href='login.html'">Entrar / Criar conta</button>`
        }
        </div>
    `;

    // Re-attach close button
    const closeBtn = document.getElementById('close-menu');
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
}

function closeMenu() {
    const sideMenu = document.getElementById('side-menu');
    const overlay = document.getElementById('menu-overlay');
    if (sideMenu) sideMenu.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
}

function logoutUser() {
    localStorage.removeItem('maison_user_name');
    localStorage.removeItem('maison_user_email');
    closeMenu();
    showToast('Você saiu da conta.');
    setTimeout(() => window.location.href = 'login.html', 1500);
}

function initMenu() {
    buildUserMenu();

    const menuBtn = document.querySelector('button[title="Menu"]');
    const sideMenu = document.getElementById('side-menu');
    const overlay = document.getElementById('menu-overlay');

    if (menuBtn && sideMenu && overlay) {
        menuBtn.addEventListener('click', () => {
            sideMenu.classList.add('active');
            overlay.classList.add('active');
        });
        overlay.addEventListener('click', closeMenu);
    }
}

// ─── INIT ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    initMenu();
});
