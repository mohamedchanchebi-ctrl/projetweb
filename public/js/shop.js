// --- shop.js ---
document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category') || 'All';
  
  initFilters(initialCategory);
  fetchProducts(initialCategory);
});

function initFilters(initialCategory) {
  const buttons = document.querySelectorAll('.filter-btn');
  
  // Set initial active state
  buttons.forEach(btn => {
    if (btn.dataset.category.toLowerCase() === initialCategory.toLowerCase()) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
    
    // Add click listener
    btn.addEventListener('click', (e) => {
      // Update active class
      buttons.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      // Update URL without reload
      const category = e.target.dataset.category;
      const url = new URL(window.location);
      if (category === 'All') {
        url.searchParams.delete('category');
      } else {
        url.searchParams.set('category', category);
      }
      window.history.pushState({}, '', url);
      
      // Fetch new data
      fetchProducts(category);
    });
  });
}

async function fetchProducts(category) {
  try {
    const grid = document.getElementById('shopGrid');
    grid.innerHTML = '<div style="text-align:center; grid-column: 1/-1;">Loading products...</div>';
    
    let url = '/api/products';
    if (category && category !== 'All') {
      url += `?category=${encodeURIComponent(category)}`;
    }
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.success) {
      renderProducts(data.products);
    } else {
      grid.innerHTML = '<div style="text-align:center; grid-column: 1/-1;">Failed to load products.</div>';
    }
  } catch (error) {
    console.error('Error fetching products:', error);
    document.getElementById('shopGrid').innerHTML = '<div style="text-align:center; grid-column: 1/-1;">Error loading products.</div>';
  }
}

function renderProducts(products) {
  const grid = document.getElementById('shopGrid');
  grid.innerHTML = '';
  
  if (products.length === 0) {
    grid.innerHTML = '<div style="text-align:center; grid-column: 1/-1;">No products found in this category.</div>';
    return;
  }
  
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card glass';
    card.onclick = (e) => {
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
        <div style="color: var(--accent-purple); font-size: 0.8rem; margin-bottom: 0.5rem; text-transform: uppercase;">${product.category}</div>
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
