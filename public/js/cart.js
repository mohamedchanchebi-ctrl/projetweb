// --- cart.js ---
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
});

function renderCart() {
  const cart = getCart();
  const container = document.getElementById('cartItems');
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem 0;">
        <i class="fas fa-shopping-cart" style="font-size: 4rem; color: var(--glass-border); margin-bottom: 1rem;"></i>
        <h3 style="color: var(--text-muted); margin-bottom: 1.5rem;">Your cart is empty</h3>
        <a href="/shop" class="btn btn-outline">Start Shopping</a>
      </div>
    `;
    updateTotals([]);
    document.getElementById('checkoutBtn').style.display = 'none';
    return;
  }
  
  document.getElementById('checkoutBtn').style.display = 'block';
  container.innerHTML = '';
  
  cart.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = 'cart-item glass';
    el.style.marginBottom = '1rem';
    
    const imgSrc = item.image;
    
    el.innerHTML = `
      <img src="${imgSrc}" alt="${item.name}">
      <div style="flex: 1;">
        <h4 style="margin-bottom: 0.5rem;">${item.name}</h4>
        <div style="color: var(--accent-gold); font-weight: bold;">${formatPrice(item.price)}</div>
      </div>
      
      <div style="display: flex; align-items: center; gap: 0.5rem; background: rgba(0,0,0,0.2); padding: 0.5rem; border-radius: 8px;">
        <button class="qty-btn" onclick="updateItemQty(${index}, -1)">-</button>
        <span style="width: 30px; text-align: center;">${item.quantity}</span>
        <button class="qty-btn" onclick="updateItemQty(${index}, 1)">+</button>
      </div>
      
      <div style="font-weight: bold; width: 100px; text-align: right;">
        ${formatPrice(item.price * item.quantity)}
      </div>
      
      <button onclick="removeItem(${index})" style="background: none; border: none; color: #ef4444; cursor: pointer; padding: 0.5rem; margin-left: 1rem;">
        <i class="fas fa-trash"></i>
      </button>
    `;
    
    container.appendChild(el);
  });
  
  updateTotals(cart);
}

function updateItemQty(index, change) {
  const cart = getCart();
  cart[index].quantity += change;
  
  if (cart[index].quantity < 1) {
    removeItem(index);
    return;
  }
  
  saveCart(cart);
  renderCart();
}

function removeItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
  showToast('Item removed from cart');
}

function updateTotals(cart) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.10; // 10% tax
  const total = subtotal + tax;
  
  document.getElementById('subtotalAmount').textContent = formatPrice(subtotal);
  document.getElementById('taxAmount').textContent = formatPrice(tax);
  document.getElementById('totalAmount').textContent = formatPrice(total);
}
