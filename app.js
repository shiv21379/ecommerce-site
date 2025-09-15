// E-commerce Application JavaScript

// Application Data
const appData = {
  products: [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      category: "Electronics",
      brand: "TechSound",
      price: 79.99,
      originalPrice: 99.99,
      description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals.",
      features: ["Active Noise Cancellation", "30-hour Battery", "Quick Charge", "Bluetooth 5.0", "Premium Build Quality"],
      images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500"],
      rating: 4.5,
      reviews: 127,
      stock: 15,
      tags: ["wireless", "bluetooth", "headphones", "noise-cancelling"]
    },
    {
      id: 2,
      name: "Eco-Friendly Water Bottle",
      category: "Sports & Outdoors",
      brand: "EcoLife",
      price: 24.99,
      originalPrice: 29.99,
      description: "Sustainable stainless steel water bottle that keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and environmentally conscious.",
      features: ["24-hour Cold Retention", "12-hour Hot Retention", "BPA-Free", "Leak-Proof", "Eco-Friendly"],
      images: ["https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500", "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500"],
      rating: 4.7,
      reviews: 89,
      stock: 32,
      tags: ["water bottle", "eco-friendly", "stainless steel", "insulated"]
    },
    {
      id: 3,
      name: "Smart Fitness Watch",
      category: "Electronics",
      brand: "FitTech",
      price: 199.99,
      originalPrice: 249.99,
      description: "Advanced fitness tracking with heart rate monitoring, GPS, sleep tracking, and smartphone integration. Water-resistant and durable design.",
      features: ["Heart Rate Monitor", "GPS Tracking", "Sleep Analysis", "Water Resistant", "7-day Battery"],
      images: ["https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500", "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=500"],
      rating: 4.3,
      reviews: 203,
      stock: 8,
      tags: ["fitness", "smartwatch", "health", "gps"]
    },
    {
      id: 4,
      name: "Organic Cotton T-Shirt",
      category: "Fashion",
      brand: "GreenWear",
      price: 29.99,
      originalPrice: 39.99,
      description: "Comfortable organic cotton t-shirt in various colors. Sustainably sourced and ethically manufactured with a perfect fit for everyday wear.",
      features: ["100% Organic Cotton", "Ethically Made", "Multiple Colors", "Comfortable Fit", "Sustainable"],
      images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500"],
      rating: 4.4,
      reviews: 156,
      stock: 25,
      tags: ["t-shirt", "organic", "cotton", "sustainable", "fashion"]
    },
    {
      id: 5,
      name: "Professional Coffee Maker",
      category: "Home & Kitchen",
      brand: "BrewMaster",
      price: 149.99,
      originalPrice: 189.99,
      description: "Professional-grade coffee maker with programmable settings, thermal carafe, and advanced brewing technology for the perfect cup every time.",
      features: ["Programmable Timer", "Thermal Carafe", "Auto Shut-off", "Water Filtration", "12-Cup Capacity"],
      images: ["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500", "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500"],
      rating: 4.6,
      reviews: 94,
      stock: 12,
      tags: ["coffee maker", "kitchen", "brewing", "thermal"]
    },
    {
      id: 6,
      name: "Yoga Mat Premium",
      category: "Sports & Outdoors",
      brand: "ZenFit",
      price: 45.99,
      originalPrice: 59.99,
      description: "Premium non-slip yoga mat made from natural rubber. Extra thick padding for comfort during practice with eco-friendly materials.",
      features: ["Non-Slip Surface", "Extra Thick Padding", "Natural Rubber", "Eco-Friendly", "Lightweight"],
      images: ["https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500", "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=500"],
      rating: 4.8,
      reviews: 178,
      stock: 20,
      tags: ["yoga", "fitness", "mat", "exercise", "rubber"]
    },
    {
      id: 7,
      name: "Wireless Charging Pad",
      category: "Electronics",
      brand: "PowerTech",
      price: 34.99,
      originalPrice: 44.99,
      description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicators and overheat protection.",
      features: ["Fast Charging", "Qi Compatible", "LED Indicators", "Overheat Protection", "Slim Design"],
      images: ["https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500", "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500"],
      rating: 4.2,
      reviews: 85,
      stock: 30,
      tags: ["wireless charging", "phone accessories", "qi", "fast charging"]
    },
    {
      id: 8,
      name: "Designer Sunglasses",
      category: "Fashion",
      brand: "SunStyle",
      price: 89.99,
      originalPrice: 129.99,
      description: "Premium designer sunglasses with UV400 protection and polarized lenses. Classic style meets modern functionality.",
      features: ["UV400 Protection", "Polarized Lenses", "Scratch Resistant", "Lightweight Frame", "Case Included"],
      images: ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500", "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"],
      rating: 4.5,
      reviews: 112,
      stock: 18,
      tags: ["sunglasses", "uv protection", "fashion", "polarized"]
    }
  ],
  categories: [
    {id: 1, name: "Electronics", count: 4, image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300"},
    {id: 2, name: "Fashion", count: 2, image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300"},
    {id: 3, name: "Sports & Outdoors", count: 2, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300"},
    {id: 4, name: "Home & Kitchen", count: 1, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300"}
  ],
  reviews: [
    {id: 1, productId: 1, user: "Sarah M.", rating: 5, comment: "Amazing sound quality and the noise cancellation works perfectly!", date: "2024-08-15"},
    {id: 2, productId: 1, user: "Mike T.", rating: 4, comment: "Great headphones, battery life is excellent as advertised.", date: "2024-08-10"},
    {id: 3, productId: 2, user: "Emma L.", rating: 5, comment: "Keeps my water cold all day long. Love the eco-friendly design!", date: "2024-08-12"},
    {id: 4, productId: 3, user: "John D.", rating: 4, comment: "Great fitness tracking features, GPS is very accurate.", date: "2024-08-08"},
    {id: 5, productId: 4, user: "Lisa K.", rating: 5, comment: "Super comfortable and the quality is outstanding for the price.", date: "2024-08-14"}
  ],
  shippingOptions: [
    {id: 1, name: "Standard Shipping", price: 5.99, days: "5-7 business days"},
    {id: 2, name: "Express Shipping", price: 12.99, days: "2-3 business days"},
    {id: 3, name: "Overnight Shipping", price: 24.99, days: "1 business day"},
    {id: 4, name: "Free Shipping", price: 0, days: "7-10 business days", minOrder: 75}
  ],
  paymentMethods: [
    {id: 1, name: "Credit Card", types: ["Visa", "Mastercard", "American Express", "Discover"]},
    {id: 2, name: "PayPal", description: "Pay securely with your PayPal account"},
    {id: 3, name: "Apple Pay", description: "Quick and secure payment with Touch ID"},
    {id: 4, name: "Google Pay", description: "Pay with your Google account"}
  ]
};

// Application State
class AppState {
  constructor() {
    // Hydrate persisted state
    try {
      this.cart = JSON.parse(localStorage.getItem('ms_cart') || '[]');
    } catch (_) {
      this.cart = [];
    }
    try {
      this.wishlist = JSON.parse(localStorage.getItem('ms_wishlist') || '[]');
    } catch (_) {
      this.wishlist = [];
    }
    this.currentUser = null;
    this.currentPage = 'home';
    this.filters = {
      category: null,
      brand: null,
      priceMin: 0,
      priceMax: 300,
      rating: null,
      search: ''
    };
    this.sortBy = 'default';
    this.displayedProducts = 6;
    this.orders = [];
    this.checkoutData = {
      shipping: {},
      payment: {},
      selectedShipping: null,
      selectedPayment: 1
    };
  }

  saveCart() {
    try {
      localStorage.setItem('ms_cart', JSON.stringify(this.cart));
    } catch (_) {}
  }

  saveWishlist() {
    try {
      localStorage.setItem('ms_wishlist', JSON.stringify(this.wishlist));
    } catch (_) {}
  }

  addToCart(productId, quantity = 1) {
    const product = appData.products.find(p => p.id === productId);
    if (!product || product.stock === 0) return;

    const existingItem = this.cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity = Math.min(existingItem.quantity + quantity, product.stock);
    } else {
      this.cart.push({...product, quantity: Math.min(quantity, product.stock)});
    }
    this.updateCartUI();
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.updateCartUI();
  }

  updateCartQuantity(productId, quantity) {
    const item = this.cart.find(item => item.id === productId);
    if (item && quantity > 0) {
      const product = appData.products.find(p => p.id === productId);
      item.quantity = Math.max(1, Math.min(quantity, product.stock));
      this.updateCartUI();
    }
  }

  toggleWishlist(productId) {
    const index = this.wishlist.findIndex(item => item.id === productId);
    if (index > -1) {
      this.wishlist.splice(index, 1);
    } else {
      const product = appData.products.find(p => p.id === productId);
      if (product) {
        this.wishlist.push(product);
      }
    }
    this.updateWishlistUI();
    // Re-render products to update wishlist button states
    if (this.currentPage === 'products') {
      renderProducts();
    } else if (this.currentPage === 'home') {
      renderFeaturedProducts();
    }
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getCartCount() {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  updateCartUI() {
    document.getElementById('cart-count').textContent = this.getCartCount();
    this.renderCartItems();
    this.saveCart();
  }

  updateWishlistUI() {
    document.getElementById('wishlist-count').textContent = this.wishlist.length;
    this.renderWishlistItems();
    this.saveWishlist();
  }

  renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (this.cart.length === 0) {
      cartItemsContainer.innerHTML = '<div class="empty-state">Your cart is empty</div>';
    } else {
      cartItemsContainer.innerHTML = this.cart.map(item => `
        <div class="cart-item">
          <img src="${item.images[0]}" alt="${item.name}" loading="lazy">
          <div class="cart-item-content">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-controls">
              <button class="quantity-btn" onclick="appState.updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
              <span>${item.quantity}</span>
              <button class="quantity-btn" onclick="appState.updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
              <button class="remove-btn" onclick="appState.removeFromCart(${item.id})">Remove</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    cartTotal.textContent = this.getCartTotal().toFixed(2);
  }

  renderWishlistItems() {
    const wishlistItemsContainer = document.getElementById('wishlist-items');

    if (this.wishlist.length === 0) {
      wishlistItemsContainer.innerHTML = '<div class="empty-state">Your wishlist is empty</div>';
    } else {
      wishlistItemsContainer.innerHTML = this.wishlist.map(item => `
        <div class="wishlist-item">
          <img src="${item.images[0]}" alt="${item.name}" loading="lazy">
          <div class="wishlist-item-content">
            <div class="wishlist-item-title">${item.name}</div>
            <div class="wishlist-item-price">$${item.price.toFixed(2)}</div>
            <div class="wishlist-item-controls">
              <button class="btn btn--sm btn--primary" onclick="appState.addToCart(${item.id}); appState.toggleWishlist(${item.id})">Add to Cart</button>
              <button class="remove-btn" onclick="appState.toggleWishlist(${item.id})">Remove</button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }
}

// Initialize application state
const appState = new AppState();

// Utility Functions
function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = '';
  
  for (let i = 0; i < fullStars; i++) {
    stars += '<span class="star">★</span>';
  }
  
  if (hasHalfStar) {
    stars += '<span class="star">☆</span>';
  }
  
  for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
    stars += '<span class="star empty">☆</span>';
  }
  
  return stars;
}

function getStockStatus(stock) {
  if (stock === 0) return { class: 'out', text: 'Out of Stock' };
  if (stock <= 5) return { class: 'low', text: `Only ${stock} left` };
  return { class: 'in', text: 'In Stock' };
}

// Product Rendering Functions
function createProductCard(product) {
  const discount = product.originalPrice > product.price ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
  const stockStatus = getStockStatus(product.stock);
  const isInWishlist = appState.wishlist.some(item => item.id === product.id);

  return `
    <div class="product-card">
      <div class="product-image" onclick="openProductModal(${product.id})">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
        ${discount > 0 ? `<div class="product-badge">-${discount}%</div>` : ''}
        <div class="product-actions">
          <button class="product-action-btn ${isInWishlist ? 'active' : ''}" onclick="event.stopPropagation(); appState.toggleWishlist(${product.id})" title="Add to Wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isInWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="product-content" onclick="openProductModal(${product.id})">
        <div class="product-brand">${product.brand}</div>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-rating">
          <div class="stars">${generateStars(product.rating)}</div>
          <span class="rating-text">(${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="current-price">${formatPrice(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <div class="stock-indicator ${stockStatus.class}">${stockStatus.text}</div>
      </div>
      <div class="product-footer">
        <button class="btn btn--primary btn--full-width" onclick="event.stopPropagation(); appState.addToCart(${product.id}); showNotification('${product.name} added to cart!')" ${product.stock === 0 ? 'disabled' : ''}>
          ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  `;
}

function createCategoryCard(category) {
  return `
    <div class="category-card" onclick="filterByCategory('${category.name}')">
      <img src="${category.image}" alt="${category.name}" loading="lazy">
      <div class="category-card-content">
        <h3>${category.name}</h3>
        <p>${category.count} products</p>
      </div>
    </div>
  `;
}

// Product Filtering and Sorting
function getFilteredProducts() {
  let filtered = [...appData.products];

  // Apply filters
  if (appState.filters.category) {
    filtered = filtered.filter(p => p.category === appState.filters.category);
  }

  if (appState.filters.brand) {
    filtered = filtered.filter(p => p.brand === appState.filters.brand);
  }

  if (appState.filters.search) {
    const search = appState.filters.search.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search) ||
      p.tags.some(tag => tag.toLowerCase().includes(search))
    );
  }

  filtered = filtered.filter(p => 
    p.price >= appState.filters.priceMin && p.price <= appState.filters.priceMax
  );

  if (appState.filters.rating) {
    filtered = filtered.filter(p => p.rating >= appState.filters.rating);
  }

  // Apply sorting
  switch (appState.sortBy) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const displayed = filtered.slice(0, appState.displayedProducts);
  
  const productsGrid = document.getElementById('products-grid');
  const productsCount = document.getElementById('products-count');
  const loadMoreBtn = document.getElementById('load-more-btn');

  if (productsGrid) {
    productsGrid.innerHTML = displayed.map(createProductCard).join('');
  }
  
  if (productsCount) {
    productsCount.textContent = `${filtered.length} products`;
  }

  if (loadMoreBtn) {
    if (displayed.length >= filtered.length) {
      loadMoreBtn.style.display = 'none';
    } else {
      loadMoreBtn.style.display = 'block';
    }
  }
}

function renderFeaturedProducts() {
  const featured = appData.products.slice(0, 4);
  const grid = document.getElementById('featured-products-grid');
  if (grid) {
    grid.innerHTML = featured.map(createProductCard).join('');
  }
}

function renderCategories() {
  const grid = document.getElementById('categories-grid');
  if (grid) {
    grid.innerHTML = appData.categories.map(createCategoryCard).join('');
  }
}

// Page Navigation
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  // Show selected page
  const targetPage = document.getElementById(`${pageId}-page`);
  if (targetPage) {
    targetPage.classList.add('active');
  }
  
  // Update navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }

  appState.currentPage = pageId;

  // Page-specific initialization
  if (pageId === 'products') {
    renderFilters();
    renderProducts();
  } else if (pageId === 'home') {
    renderCategories();
    renderFeaturedProducts();
  } else if (pageId === 'account') {
    renderAccountPage();
  } else if (pageId === 'checkout') {
    renderCheckoutPage();
  }
}

// Search Functionality
function setupSearch() {
  const searchInput = document.getElementById('search-input');
  const searchSuggestions = document.querySelector('.search-suggestions');
  let activeIndex = -1;

  if (!searchInput || !searchSuggestions) return;

  const debounce = (fn, wait = 250) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn(...args), wait);
    };
  };

  const updateSuggestions = () => {
    const query = searchInput.value.trim();
    if (query.length < 2) {
      searchSuggestions.classList.add('hidden');
      return;
    }
    const suggestions = appData.products
      .filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || 
                  p.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())))
      .slice(0, 5);
    if (suggestions.length > 0) {
      searchSuggestions.innerHTML = suggestions.map((p, idx) => 
        `<div class="suggestion-item" data-index="${idx}" onclick="selectSuggestion('${p.name}', ${p.id})">${p.name}</div>`
      ).join('');
      searchSuggestions.classList.remove('hidden');
      activeIndex = -1;
    } else {
      searchSuggestions.classList.add('hidden');
    }
  };

  searchInput.addEventListener('input', debounce(updateSuggestions, 250));

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      searchSuggestions.classList.add('hidden');
    }
  });

  const searchBtn = document.querySelector('.search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', performSearch);
  }
  
  searchInput.addEventListener('keydown', (e) => {
    const items = searchSuggestions.querySelectorAll('.suggestion-item');
    if (e.key === 'ArrowDown' && items.length) {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % items.length;
    } else if (e.key === 'ArrowUp' && items.length) {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + items.length) % items.length;
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0 && items[activeIndex]) {
        items[activeIndex].click();
        return;
      }
      performSearch();
    }
    items.forEach((el, idx) => {
      el.classList.toggle('active', idx === activeIndex);
    });
  });
}

function selectSuggestion(name, productId) {
  const searchInput = document.getElementById('search-input');
  const searchSuggestions = document.querySelector('.search-suggestions');
  if (searchInput) searchInput.value = name;
  if (searchSuggestions) searchSuggestions.classList.add('hidden');
  openProductModal(productId);
}

function performSearch() {
  const searchInput = document.getElementById('search-input');
  const searchSuggestions = document.querySelector('.search-suggestions');
  if (!searchInput) return;
  
  const query = searchInput.value.trim();
  appState.filters.search = query;
  showPage('products');
  if (searchSuggestions) {
    searchSuggestions.classList.add('hidden');
  }
}

// Product Modal
function openProductModal(productId) {
  const product = appData.products.find(p => p.id === productId);
  if (!product) return;

  const reviews = appData.reviews.filter(r => r.productId === productId);
  const isInWishlist = appState.wishlist.some(item => item.id === productId);
  const stockStatus = getStockStatus(product.stock);

  const modalContent = `
    <div class="product-detail-content">
      <div class="product-images">
        <div class="main-image">
          <img id="main-product-image" src="${product.images[0]}" alt="${product.name}">
        </div>
        <div class="thumbnail-images">
          ${product.images.map((img, index) => 
            `<div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${img}', ${index})">
              <img src="${img}" alt="${product.name}">
            </div>`
          ).join('')}
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <h1>${product.name}</h1>
        <div class="product-rating">
          <div class="stars">${generateStars(product.rating)}</div>
          <span class="rating-text">(${product.reviews} reviews)</span>
        </div>
        <div class="product-price">
          <span class="current-price">${formatPrice(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <div class="stock-indicator ${stockStatus.class}">${stockStatus.text}</div>
        <p>${product.description}</p>
        
        <div class="product-features">
          <h4>Key Features</h4>
          <ul class="features-list">
            ${product.features.map(feature => `<li>${feature}</li>`).join('')}
          </ul>
        </div>
        
        <div class="product-actions-detail">
          <div class="quantity-selector">
            <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
            <input type="number" id="quantity-input" class="quantity-input" value="1" min="1" max="${product.stock}">
            <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
          </div>
          <button class="btn btn--primary" onclick="addToCartFromModal(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
            ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
          <button class="btn btn--outline ${isInWishlist ? 'active' : ''}" onclick="toggleWishlistFromModal(${product.id})">
            ${isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
          </button>
        </div>
      </div>
    </div>
    
    <div class="reviews-section">
      <div class="reviews-header">
        <h3>Customer Reviews</h3>
      </div>
      <div class="reviews-list">
        ${reviews.length > 0 ? reviews.map(review => `
          <div class="review-item">
            <div class="review-header">
              <span class="review-author">${review.user}</span>
              <div class="stars">${generateStars(review.rating)}</div>
              <span class="review-date">${new Date(review.date).toLocaleDateString()}</span>
            </div>
            <p>${review.comment}</p>
          </div>
        `).join('') : '<p>No reviews yet</p>'}
      </div>
    </div>
  `;

  const productDetail = document.getElementById('product-detail');
  const productModal = document.getElementById('product-modal');
  const overlay = document.getElementById('overlay');
  
  if (productDetail) productDetail.innerHTML = modalContent;
  if (productModal) productModal.classList.remove('hidden');
  if (overlay) overlay.classList.remove('hidden');
}

function changeMainImage(src, index) {
  const mainImage = document.getElementById('main-product-image');
  if (mainImage) mainImage.src = src;
  
  document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === index);
  });
}

function changeQuantity(delta) {
  const input = document.getElementById('quantity-input');
  if (input) {
    const newValue = Math.max(1, Math.min(parseInt(input.value) + delta, parseInt(input.max)));
    input.value = newValue;
  }
}

function addToCartFromModal(productId) {
  const quantityInput = document.getElementById('quantity-input');
  const quantity = quantityInput ? parseInt(quantityInput.value) : 1;
  appState.addToCart(productId, quantity);
  closeProductModal();
  showNotification('Product added to cart!');
}

function toggleWishlistFromModal(productId) {
  appState.toggleWishlist(productId);
  const product = appData.products.find(p => p.id === productId);
  const isInWishlist = appState.wishlist.some(item => item.id === productId);
  showNotification(isInWishlist ? `${product.name} added to wishlist!` : `${product.name} removed from wishlist!`);
  closeProductModal();
}

function closeProductModal() {
  const productModal = document.getElementById('product-modal');
  const overlay = document.getElementById('overlay');
  if (productModal) productModal.classList.add('hidden');
  if (overlay) overlay.classList.add('hidden');
}

// Filter Functions
function renderFilters() {
  // Category filters
  const categoryFilters = document.getElementById('category-filters');
  if (categoryFilters) {
    categoryFilters.innerHTML = appData.categories.map(cat => 
      `<label><input type="checkbox" value="${cat.name}" ${appState.filters.category === cat.name ? 'checked' : ''}> ${cat.name}</label>`
    ).join('');
  }

  // Brand filters
  const brands = [...new Set(appData.products.map(p => p.brand))];
  const brandFilters = document.getElementById('brand-filters');
  if (brandFilters) {
    brandFilters.innerHTML = brands.map(brand => 
      `<label><input type="checkbox" value="${brand}" ${appState.filters.brand === brand ? 'checked' : ''}> ${brand}</label>`
    ).join('');
  }

  // Price range
  const priceMin = document.getElementById('price-min');
  const priceMax = document.getElementById('price-max');
  const priceMinValue = document.getElementById('price-min-value');
  const priceMaxValue = document.getElementById('price-max-value');
  
  if (priceMin) priceMin.value = appState.filters.priceMin;
  if (priceMax) priceMax.value = appState.filters.priceMax;
  if (priceMinValue) priceMinValue.textContent = appState.filters.priceMin;
  if (priceMaxValue) priceMaxValue.textContent = appState.filters.priceMax;
}

function filterByCategory(categoryName) {
  appState.filters.category = categoryName;
  appState.filters.search = ''; // Clear search when filtering by category
  showPage('products');
}

// Cart and Wishlist Toggles
function toggleCart() {
  const cartSidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('overlay');
  
  if (cartSidebar && overlay) {
    const isHidden = cartSidebar.classList.contains('hidden');
    
    if (isHidden) {
      cartSidebar.classList.remove('hidden');
      overlay.classList.remove('hidden');
      appState.renderCartItems();
    } else {
      cartSidebar.classList.add('hidden');
      overlay.classList.add('hidden');
    }
  }
}

function toggleWishlist() {
  const wishlistSidebar = document.getElementById('wishlist-sidebar');
  const overlay = document.getElementById('overlay');
  
  if (wishlistSidebar && overlay) {
    const isHidden = wishlistSidebar.classList.contains('hidden');
    
    if (isHidden) {
      wishlistSidebar.classList.remove('hidden');
      overlay.classList.remove('hidden');
      appState.renderWishlistItems();
    } else {
      wishlistSidebar.classList.add('hidden');
      overlay.classList.add('hidden');
    }
  }
}

function closeSidebars() {
  const cartSidebar = document.getElementById('cart-sidebar');
  const wishlistSidebar = document.getElementById('wishlist-sidebar');
  const overlay = document.getElementById('overlay');
  
  if (cartSidebar) cartSidebar.classList.add('hidden');
  if (wishlistSidebar) wishlistSidebar.classList.add('hidden');
  if (overlay) overlay.classList.add('hidden');
}

// Account Management
function renderAccountPage() {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const userDashboard = document.getElementById('user-dashboard');

  if (appState.currentUser) {
    if (loginForm) loginForm.classList.add('hidden');
    if (signupForm) signupForm.classList.add('hidden');
    if (userDashboard) userDashboard.classList.remove('hidden');
    renderOrderHistory();
  } else {
    if (loginForm) loginForm.classList.remove('hidden');
    if (signupForm) signupForm.classList.add('hidden');
    if (userDashboard) userDashboard.classList.add('hidden');
  }
}

function login(email, password) {
  // Simulate login
  appState.currentUser = { email, name: email.split('@')[0] };
  showNotification('Login successful!');
  renderAccountPage();
  const accountLabel = document.getElementById('account-label');
  const accountAvatar = document.getElementById('account-avatar');
  if (accountLabel) accountLabel.textContent = appState.currentUser.name;
  if (accountAvatar) accountAvatar.textContent = (appState.currentUser.name[0] || 'A').toUpperCase();
}

function signup(name, email, password) {
  // Simulate signup
  appState.currentUser = { email, name };
  showNotification('Account created successfully!');
  renderAccountPage();
  const accountLabel = document.getElementById('account-label');
  const accountAvatar = document.getElementById('account-avatar');
  if (accountLabel) accountLabel.textContent = appState.currentUser.name;
  if (accountAvatar) accountAvatar.textContent = (appState.currentUser.name[0] || 'A').toUpperCase();
}

function logout() {
  appState.currentUser = null;
  const accountLabel = document.getElementById('account-label');
  const accountAvatar = document.getElementById('account-avatar');
  if (accountLabel) accountLabel.textContent = 'Account';
  if (accountAvatar) accountAvatar.textContent = 'A';
  renderAccountPage();
  showNotification('Logged out successfully!');
}

function renderOrderHistory() {
  const orderHistory = document.getElementById('order-history');
  if (!orderHistory) return;
  
  if (appState.orders.length === 0) {
    orderHistory.innerHTML = '<p>No orders yet</p>';
  } else {
    orderHistory.innerHTML = appState.orders.map(order => `
      <div class="order-item">
        <h4>Order #${order.id}</h4>
        <p>Date: ${new Date(order.date).toLocaleDateString()}</p>
        <p>Total: ${formatPrice(order.total)}</p>
        <p>Status: ${order.status}</p>
      </div>
    `).join('');
  }
}

// Checkout Process functions (keeping the same as before)
function renderCheckoutPage() {
  if (appState.cart.length === 0) {
    showPage('home');
    showNotification('Your cart is empty!');
    return;
  }
  renderShippingOptions();
  renderPaymentMethods();
  updateOrderSummary();
}

function renderShippingOptions() {
  const container = document.getElementById('shipping-options');
  if (!container) return;
  const subtotal = appState.getCartTotal();
  container.innerHTML = appData.shippingOptions.map(option => {
    const isDisabled = option.minOrder && subtotal < option.minOrder;
    return `
      <div class="shipping-option ${isDisabled ? 'disabled' : ''}" onclick="${!isDisabled ? `selectShipping(${option.id})` : ''}">
        <input type="radio" name="shipping" value="${option.id}" ${appState.checkoutData.selectedShipping === option.id ? 'checked' : ''} ${isDisabled ? 'disabled' : ''}>
        <div class="shipping-info">
          <div class="shipping-name">${option.name}</div>
          <div class="shipping-details">
            ${option.days}
            ${option.minOrder ? ` (minimum order $${option.minOrder})` : ''}
          </div>
        </div>
        <div class="shipping-price">${option.price === 0 ? 'Free' : formatPrice(option.price)}</div>
      </div>
    `;
  }).join('');
}

function renderPaymentMethods() {
  const container = document.getElementById('payment-methods');
  if (!container) return;
  container.innerHTML = appData.paymentMethods.map(method => `
    <div class="payment-method" onclick="selectPayment(${method.id})">
      <input type="radio" name="payment" value="${method.id}" ${appState.checkoutData.selectedPayment === method.id ? 'checked' : ''}>
      <div class="payment-info">
        <div class="payment-name">${method.name}</div>
        ${method.description ? `<div class="payment-description">${method.description}</div>` : ''}
      </div>
    </div>
  `).join('');
}

function selectShipping(shippingId) {
  appState.checkoutData.selectedShipping = shippingId;
  updateOrderSummary();
}

function selectPayment(paymentId) {
  appState.checkoutData.selectedPayment = paymentId;
}

function updateOrderSummary() {
  const container = document.getElementById('order-summary');
  if (!container) return;
  const subtotal = appState.getCartTotal();
  const shipping = appState.checkoutData.selectedShipping ? 
    appData.shippingOptions.find(s => s.id === appState.checkoutData.selectedShipping)?.price || 0 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  container.innerHTML = `
    <div class="summary-item">
      <span>Subtotal</span>
      <span>${formatPrice(subtotal)}</span>
    </div>
    <div class="summary-item">
      <span>Shipping</span>
      <span>${formatPrice(shipping)}</span>
    </div>
    <div class="summary-item">
      <span>Tax</span>
      <span>${formatPrice(tax)}</span>
    </div>
    <div class="summary-item">
      <span>Total</span>
      <span>${formatPrice(total)}</span>
    </div>
  `;
}

function nextCheckoutStep(step) {
  const steps = ['shipping', 'payment', 'review'];
  const currentIndex = steps.indexOf(step);
  if (currentIndex < steps.length - 1) {
    showCheckoutStep(steps[currentIndex + 1]);
  }
}

function prevCheckoutStep(step) {
  const steps = ['shipping', 'payment', 'review'];
  const currentIndex = steps.indexOf(step);
  if (currentIndex > 0) {
    showCheckoutStep(steps[currentIndex - 1]);
  }
}

function showCheckoutStep(step) {
  document.querySelectorAll('.checkout-step').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.progress-step').forEach(s => s.classList.remove('active'));
  const stepElement = document.getElementById(`${step}-step`);
  if (stepElement) stepElement.classList.add('active');
  const stepIndex = ['shipping', 'payment', 'review'].indexOf(step);
  const progressSteps = document.querySelectorAll('.progress-step');
  if (progressSteps[stepIndex]) {
    progressSteps[stepIndex].classList.add('active');
  }
  if (step === 'review') {
    renderOrderReview();
  }
}

function renderOrderReview() {
  const container = document.getElementById('review-items');
  if (!container) return;
  container.innerHTML = appState.cart.map(item => `
    <div class="review-item" style="display: flex; align-items: center; padding: 12px; border: 1px solid var(--color-border); border-radius: 8px; margin-bottom: 12px;">
      <img src="${item.images[0]}" alt="${item.name}" loading="lazy" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px;">
      <div style="flex: 1; margin-left: 12px;">
        <div style="font-weight: 500;">${item.name}</div>
        <div style="color: var(--color-text-secondary);">Quantity: ${item.quantity}</div>
        <div style="color: var(--color-primary); font-weight: bold;">${formatPrice(item.price * item.quantity)}</div>
      </div>
    </div>
  `).join('');
}

function placeOrder() {
  if (!appState.currentUser) {
    showNotification('Please log in to place an order');
    showPage('account');
    return;
  }

  const orderId = Date.now().toString();
  const subtotal = appState.getCartTotal();
  const shipping = appState.checkoutData.selectedShipping ? 
    appData.shippingOptions.find(s => s.id === appState.checkoutData.selectedShipping)?.price || 0 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const order = {
    id: orderId,
    date: new Date().toISOString(),
    items: [...appState.cart],
    total,
    status: 'Processing'
  };

  appState.orders.push(order);
  appState.cart = [];
  appState.updateCartUI();
  showOrderConfirmation(order);
}

function showOrderConfirmation(order) {
  const orderDetails = document.getElementById('order-details');
  if (orderDetails) {
    orderDetails.innerHTML = `
      <div style="text-align: left;">
        <h3>Order #${order.id}</h3>
        <p><strong>Date:</strong> ${new Date(order.date).toLocaleDateString()}</p>
        <p><strong>Total:</strong> ${formatPrice(order.total)}</p>
        <p><strong>Status:</strong> ${order.status}</p>
        <div style="margin-top: 16px;">
          <h4>Items:</h4>
          ${order.items.map(item => `
            <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-border);">
              <span>${item.name} (x${item.quantity})</span>
              <span>${formatPrice(item.price * item.quantity)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
  showPage('order-confirmation');
}

// Notification System
function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--color-primary);
    color: var(--color-btn-primary-text);
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: var(--shadow-lg);
    z-index: 10000;
    animation: slideInRight 0.3s ease-out;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Event Listeners Setup
function setupEventListeners() {
  // Navigation links
  document.querySelectorAll('[data-page]').forEach(element => {
    element.addEventListener('click', (e) => {
      e.preventDefault();
      const page = e.target.getAttribute('data-page');
      showPage(page);
    });
  });

  // Category links
  document.querySelectorAll('[data-category]').forEach(element => {
    element.addEventListener('click', (e) => {
      e.preventDefault();
      const category = e.target.getAttribute('data-category');
      filterByCategory(category);
    });
  });

  // Cart and Wishlist toggles
  const cartBtn = document.getElementById('cart-btn');
  const wishlistBtn = document.getElementById('wishlist-btn');
  const closeCart = document.getElementById('close-cart');
  const closeWishlist = document.getElementById('close-wishlist');
  const overlay = document.getElementById('overlay');

  if (cartBtn) cartBtn.addEventListener('click', toggleCart);
  if (wishlistBtn) wishlistBtn.addEventListener('click', toggleWishlist);
  if (closeCart) closeCart.addEventListener('click', closeSidebars);
  if (closeWishlist) closeWishlist.addEventListener('click', closeSidebars);
  if (overlay) overlay.addEventListener('click', () => {
    closeSidebars();
    closeProductModal();
  });

  // Modal close
  const closeModalBtn = document.getElementById('close-modal');
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeProductModal);

  // Account button + dropdown
  const accountBtn = document.getElementById('account-btn');
  const accountDropdown = document.getElementById('account-dropdown');
  const accountLabel = document.getElementById('account-label');
  const accountAvatar = document.getElementById('account-avatar');
  const accountMenu = document.querySelector('.account-menu');

  const refreshAccountUI = () => {
    if (!accountBtn || !accountDropdown) return;
    const isLoggedIn = !!appState.currentUser;
    if (isLoggedIn) {
      const name = appState.currentUser.name || appState.currentUser.email;
      accountLabel.textContent = name.split(' ')[0];
      accountAvatar.textContent = (name[0] || 'A').toUpperCase();
      accountDropdown.querySelector('[data-action="login"]').style.display = 'none';
      accountDropdown.querySelector('[data-action="signup"]').style.display = 'none';
      accountDropdown.querySelector('[data-action="logout"]').style.display = 'block';
      accountDropdown.querySelector('[data-action="goto-account"]').style.display = 'block';
      accountDropdown.querySelector('[data-action="orders"]').style.display = 'block';
    } else {
      accountLabel.textContent = 'Account';
      accountAvatar.textContent = 'A';
      accountDropdown.querySelector('[data-action="login"]').style.display = 'block';
      accountDropdown.querySelector('[data-action="signup"]').style.display = 'block';
      accountDropdown.querySelector('[data-action="logout"]').style.display = 'none';
      accountDropdown.querySelector('[data-action="goto-account"]').style.display = 'none';
      accountDropdown.querySelector('[data-action="orders"]').style.display = 'none';
    }
  };

  if (accountBtn && accountDropdown) {
    accountBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const expanded = accountBtn.getAttribute('aria-expanded') === 'true';
      accountBtn.setAttribute('aria-expanded', String(!expanded));
      accountDropdown.classList.toggle('hidden');
      refreshAccountUI();
    });

    document.addEventListener('click', (e) => {
      if (accountMenu && !accountMenu.contains(e.target)) {
        accountDropdown.classList.add('hidden');
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    });

    accountDropdown.addEventListener('click', (e) => {
      const target = e.target.closest('.account-item');
      if (!target) return;
      const action = target.getAttribute('data-action');
      if (action === 'goto-account') {
        showPage('account');
      } else if (action === 'orders') {
        showPage('account');
        // Would navigate to orders section if implemented
      } else if (action === 'logout') {
        logout();
      } else if (action === 'login') {
        showPage('account');
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        if (loginForm) loginForm.classList.remove('hidden');
        if (signupForm) signupForm.classList.add('hidden');
      } else if (action === 'signup') {
        showPage('account');
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        if (loginForm) loginForm.classList.add('hidden');
        if (signupForm) signupForm.classList.remove('hidden');
      }
      accountDropdown.classList.add('hidden');
      accountBtn.setAttribute('aria-expanded', 'false');
    });

    // Initialize menu state
    refreshAccountUI();
  }

  // Account forms
  const showSignup = document.getElementById('show-signup');
  const showLogin = document.getElementById('show-login');
  const loginFormElement = document.getElementById('login-form-element');
  const signupFormElement = document.getElementById('signup-form-element');
  const logoutBtn = document.getElementById('logout-btn');

  if (showSignup) {
    showSignup.addEventListener('click', (e) => {
      e.preventDefault();
      const loginForm = document.getElementById('login-form');
      const signupForm = document.getElementById('signup-form');
      if (loginForm) loginForm.classList.add('hidden');
      if (signupForm) signupForm.classList.remove('hidden');
    });
  }

  if (showLogin) {
    showLogin.addEventListener('click', (e) => {
      e.preventDefault();
      const signupForm = document.getElementById('signup-form');
      const loginForm = document.getElementById('login-form');
      if (signupForm) signupForm.classList.add('hidden');
      if (loginForm) loginForm.classList.remove('hidden');
    });
  }

  if (loginFormElement) {
    loginFormElement.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = e.target.querySelectorAll('input');
      login(inputs[0].value, inputs[1].value);
    });
  }

  if (signupFormElement) {
    signupFormElement.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = e.target.querySelectorAll('input');
      signup(inputs[0].value, inputs[1].value, inputs[2].value);
    });
  }

  if (logoutBtn) logoutBtn.addEventListener('click', logout);

  // Filters
  const categoryFilters = document.getElementById('category-filters');
  const brandFilters = document.getElementById('brand-filters');
  const ratingFilters = document.getElementById('rating-filters');

  if (categoryFilters) {
    categoryFilters.addEventListener('change', (e) => {
      if (e.target.type === 'checkbox') {
        if (e.target.checked) {
          document.querySelectorAll('#category-filters input[type="checkbox"]').forEach(cb => {
            if (cb !== e.target) cb.checked = false;
          });
          appState.filters.category = e.target.value;
        } else {
          appState.filters.category = null;
        }
        renderProducts();
      }
    });
  }

  if (brandFilters) {
    brandFilters.addEventListener('change', (e) => {
      if (e.target.type === 'checkbox') {
        if (e.target.checked) {
          document.querySelectorAll('#brand-filters input[type="checkbox"]').forEach(cb => {
            if (cb !== e.target) cb.checked = false;
          });
          appState.filters.brand = e.target.value;
        } else {
          appState.filters.brand = null;
        }
        renderProducts();
      }
    });
  }

  if (ratingFilters) {
    ratingFilters.addEventListener('change', (e) => {
      if (e.target.type === 'checkbox') {
        if (e.target.checked) {
          document.querySelectorAll('#rating-filters input[type="checkbox"]').forEach(cb => {
            if (cb !== e.target) cb.checked = false;
          });
          appState.filters.rating = parseFloat(e.target.value);
        } else {
          appState.filters.rating = null;
        }
        renderProducts();
      }
    });
  }

  // Price range
  const priceMin = document.getElementById('price-min');
  const priceMax = document.getElementById('price-max');

  if (priceMin) {
    priceMin.addEventListener('input', (e) => {
      const value = parseInt(e.target.value);
      appState.filters.priceMin = value;
      const priceMinValue = document.getElementById('price-min-value');
      if (priceMinValue) priceMinValue.textContent = value;
      renderProducts();
    });
  }

  if (priceMax) {
    priceMax.addEventListener('input', (e) => {
      const value = parseInt(e.target.value);
      appState.filters.priceMax = value;
      const priceMaxValue = document.getElementById('price-max-value');
      if (priceMaxValue) priceMaxValue.textContent = value;
      renderProducts();
    });
  }

  // Sort
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      appState.sortBy = e.target.value;
      renderProducts();
    });
  }

  // Load more
  const loadMoreBtn = document.getElementById('load-more-btn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      appState.displayedProducts += 6;
      renderProducts();
    });
  }

  // Checkout navigation
  const nextToPayment = document.getElementById('next-to-payment');
  const backToShipping = document.getElementById('back-to-shipping');
  const nextToReview = document.getElementById('next-to-review');
  const backToPayment = document.getElementById('back-to-payment');
  const placeOrderBtn = document.getElementById('place-order');

  if (nextToPayment) nextToPayment.addEventListener('click', () => nextCheckoutStep('shipping'));
  if (backToShipping) backToShipping.addEventListener('click', () => prevCheckoutStep('payment'));
  if (nextToReview) nextToReview.addEventListener('click', () => nextCheckoutStep('payment'));
  if (backToPayment) backToPayment.addEventListener('click', () => prevCheckoutStep('review'));
  if (placeOrderBtn) placeOrderBtn.addEventListener('click', placeOrder);

  // Checkout buttons
  const checkoutBtn = document.getElementById('checkout-btn');
  const viewCart = document.getElementById('view-cart');

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      closeSidebars();
      showPage('checkout');
    });
  }

  if (viewCart) {
    viewCart.addEventListener('click', () => {
      closeSidebars();
      showNotification('Cart view not implemented - use checkout instead');
    });
  }

  // Newsletter
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showNotification('Thank you for subscribing to our newsletter!');
      e.target.reset();
    });
  }

  // Track order
  const trackOrder = document.getElementById('track-order');
  if (trackOrder) {
    trackOrder.addEventListener('click', () => {
      showNotification('Order tracking not implemented in this demo');
    });
  }
}

// Initialize Application
function initApp() {
  setupEventListeners();
  setupSearch();
  setupThemeToggle();
  showPage('home');
  appState.updateCartUI();
  appState.updateWishlistUI();
}

// Start the application
document.addEventListener('DOMContentLoaded', initApp);

// Theme toggle logic
function setupThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const applyTheme = (mode) => {
    if (mode === 'dark') {
      document.documentElement.setAttribute('data-color-scheme', 'dark');
    } else if (mode === 'light') {
      document.documentElement.setAttribute('data-color-scheme', 'light');
    } else {
      document.documentElement.removeAttribute('data-color-scheme');
    }
  };

  const getPreferred = () => {
    const saved = localStorage.getItem('ms_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const current = getPreferred();
  applyTheme(current);

  toggle.addEventListener('click', () => {
    const currentMode = document.documentElement.getAttribute('data-color-scheme') || getPreferred();
    const next = currentMode === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('ms_theme', next);
  });
}