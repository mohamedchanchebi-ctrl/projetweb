// --- checkout.js ---
document.addEventListener('DOMContentLoaded', () => {
  const cart = getCart();
  
  if (cart.length === 0) {
    window.location.href = '/cart';
    return;
  }
  
  renderOrderSummary(cart);
  
  // Format card number as user types
  const cardInput = document.querySelector('input[placeholder="0000 0000 0000 0000"]');
  if (cardInput) {
    cardInput.addEventListener('input', function (e) {
      this.value = this.value.replace(/[^\d]/g, '').replace(/(.{4})/g, '$1 ').trim();
    });
  }
  
  // Format expiry date
  const expiryInput = document.querySelector('input[placeholder="MM/YY"]');
  if (expiryInput) {
    expiryInput.addEventListener('input', function (e) {
      this.value = this.value.replace(/[^\d]/g, '');
      if (this.value.length > 2) {
        this.value = this.value.substring(0, 2) + '/' + this.value.substring(2, 4);
      }
    });
  }
  
  // Handle form submission
  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show success modal
    document.getElementById('successModal').style.display = 'flex';
    
    // Clear cart
    localStorage.removeItem('luxeCart');
  });
});

function renderOrderSummary(cart) {
  const container = document.getElementById('checkoutItems');
  container.innerHTML = '';
  
  cart.forEach(item => {
    container.innerHTML += `
      <div style="display: flex; justify-content: space-between; margin-bottom: 0.8rem; font-size: 0.9rem;">
        <span style="color: var(--text-muted)">${item.quantity}x ${item.name}</span>
        <span>${formatPrice(item.price * item.quantity)}</span>
      </div>
    `;
  });
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.10;
  const total = subtotal + tax;
  
  document.getElementById('subtotalAmount').textContent = formatPrice(subtotal);
  document.getElementById('taxAmount').textContent = formatPrice(tax);
  document.getElementById('totalAmount').textContent = formatPrice(total);
}
