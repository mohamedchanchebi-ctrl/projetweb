// --- main.js ---
// Shared utilities, navigation, floating shapes, cart counter, auth state

document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initFloatingShapes();
  updateCartBadge();
  checkAuthState();
});

function initNavScroll() {
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function initFloatingShapes() {
  // Shapes are already in HTML for background
}

function getCart() {
  const cart = localStorage.getItem('luxeCart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('luxeCart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const badge = document.getElementById('cartBadge');
  if (badge) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'inline-block' : 'none';
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price);
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type} glass`;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  // Trigger reflow
  void toast.offsetWidth;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function checkAuthState() {
  const token = localStorage.getItem('luxeToken');
  const user = JSON.parse(localStorage.getItem('luxeUser'));
  const authLink = document.getElementById('authLink');
  
  if (authLink) {
    if (token && user) {
      authLink.innerHTML = `<i class="fas fa-user"></i> ${user.name}`;
      authLink.href = '#';
      authLink.addEventListener('click', (e) => {
        e.preventDefault();
        if(confirm('Do you want to logout?')) {
            localStorage.removeItem('luxeToken');
            localStorage.removeItem('luxeUser');
            window.location.reload();
        }
      });
    } else {
      authLink.innerHTML = `<i class="fas fa-sign-in-alt"></i> Login`;
      authLink.href = '/auth';
    }
  }
}

// Add to cart globally accessible function
window.addToCart = function(product, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  
  saveCart(cart);
  showToast(`${product.name} added to cart!`);
};
