// --- home.js ---
document.addEventListener('DOMContentLoaded', () => {
  fetchFeaturedProducts();
});

async function fetchFeaturedProducts() {
  try {
    const response = await fetch('/api/products');
    const data = await response.json();
    
    if (data.success) {
      // Get first 4 products for featured section
      const featured = data.products.slice(0, 4);
      renderFeaturedProducts(featured);
    }
  } catch (error) {
    console.error('Error fetching featured products:', error);
  }
}

function renderFeaturedProducts(products) {
  const grid = document.getElementById('featuredGrid');
  grid.innerHTML = '';
  
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card glass';
    card.onclick = (e) => {
      // Prevent navigation if clicking add to cart
      if(e.target.tagName !== 'BUTTON' && !e.target.closest('.btn')) {
        window.location.href = `/product?id=${product.id}`;
      }
    };
    
    const imgSrc = product.image;
    
    card.innerHTML = `
      <div class="product-img-container">
        <img src="${imgSrc}" alt="${product.name}">
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <div class="product-price">${formatPrice(product.price)}</div>
        <button class="btn btn-outline" onclick="event.stopPropagation(); addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
          Add to Cart
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}
