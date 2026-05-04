// --- product.js ---
let currentProduct = null;

document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  
  if (productId) {
    fetchProduct(productId);
  } else {
    document.getElementById('productContainer').innerHTML = `
      <div style="text-align: center; width: 100%;">
        <h2>Product not found</h2>
        <a href="/shop" class="btn btn-primary" style="margin-top: 1rem;">Back to Shop</a>
      </div>
    `;
  }
});

async function fetchProduct(id) {
  try {
    const response = await fetch(`/api/products/${id}`);
    const data = await response.json();
    
    if (data.success) {
      currentProduct = data.product;
      renderProduct(currentProduct);
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Error fetching product:', error);
    document.getElementById('productContainer').innerHTML = `
      <div style="text-align: center; width: 100%;">
        <h2>Error loading product</h2>
        <a href="/shop" class="btn btn-primary" style="margin-top: 1rem;">Back to Shop</a>
      </div>
    `;
  }
}

function renderProduct(product) {
  const container = document.getElementById('productContainer');
  const imgSrc = product.image;
  
  // Create stars HTML
  const fullStars = Math.floor(product.rating);
  const halfStar = product.rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  
  let starsHtml = '';
  for(let i=0; i<fullStars; i++) starsHtml += '<i class="fas fa-star"></i>';
  if(halfStar) starsHtml += '<i class="fas fa-star-half-alt"></i>';
  for(let i=0; i<emptyStars; i++) starsHtml += '<i class="far fa-star"></i>';
  
  container.innerHTML = `
    <div class="flip-card">
      <div class="flip-card-inner">
        <div class="flip-card-front glass">
          <img src="${imgSrc}" alt="${product.name}">
        </div>
        <div class="flip-card-back glass">
          <h3 style="color: var(--accent-gold); margin-bottom: 1rem;">Features</h3>
          <ul style="text-align: left; margin-left: 1rem; color: var(--text-muted); line-height: 1.8;">
            <li>Premium Quality Materials</li>
            <li>Extended Warranty Included</li>
            <li>Free Express Shipping</li>
            <li>30-Day Return Policy</li>
          </ul>
          <div style="margin-top: 2rem; opacity: 0.5;">Hover to flip back</div>
        </div>
      </div>
    </div>
    
    <div class="product-details">
      <div style="color: var(--accent-purple); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 0.5rem; font-weight: 600;">
        ${product.category}
      </div>
      <h1 style="font-size: 3rem; margin-bottom: 1rem;">${product.name}</h1>
      
      <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem;">
        <div style="color: var(--accent-gold);">${starsHtml}</div>
        <span style="color: var(--text-muted);">${product.rating} (${product.reviews} reviews)</span>
      </div>
      
      <div style="font-size: 2.5rem; color: var(--accent-gold); font-weight: 700; margin-bottom: 1.5rem;">
        ${formatPrice(product.price)}
      </div>
      
      <p style="font-size: 1.1rem; margin-bottom: 2rem;">${product.description}</p>
      
      <div style="display: flex; gap: 1rem; align-items: center;">
        <div style="display: flex; align-items: center; background: rgba(255,255,255,0.05); border-radius: 8px; border: 1px solid var(--glass-border); padding: 0.5rem;">
          <button class="qty-btn" onclick="updateQty(-1)">-</button>
          <span id="productQty" style="width: 40px; text-align: center; font-weight: bold;">1</span>
          <button class="qty-btn" onclick="updateQty(1)">+</button>
        </div>
        
        <button class="btn btn-primary" onclick="handleAddCart()" style="flex: 1; padding: 1rem;">
          <i class="fas fa-cart-plus" style="margin-right: 0.5rem;"></i> Add to Cart
        </button>
      </div>
    </div>
  `;
}

function updateQty(change) {
  const qtyEl = document.getElementById('productQty');
  let qty = parseInt(qtyEl.textContent);
  qty += change;
  if (qty < 1) qty = 1;
  qtyEl.textContent = qty;
}

function handleAddCart() {
  const qty = parseInt(document.getElementById('productQty').textContent);
  window.addToCart(currentProduct, qty);
}
