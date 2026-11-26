/**
 * ShopNova E-Commerce MVP Engine
 * Handles State, Cart, Checkout, Simulated Payment, Order Tracking, and Admin Dashboard
 */

(function () {
  'use strict';

  // ==========================================================================
  // State Initialization
  // ==========================================================================
  let products = [];
  let cart = [];
  let orders = [];
  let currentUser = null;
  let activeCategory = 'all';
  let searchQuery = '';
  let activeSort = 'featured';
  let appliedPromo = null;
  let activePaymentMethod = 'card';

  // Seed default demo orders if none exist
  const DEFAULT_ORDERS = [
    {
      id: 'ORD-78214',
      customer: {
        name: 'Alex Johnson',
        email: 'alex@example.com',
        address: '123 Market Street',
        city: 'San Francisco',
        postal: '94103'
      },
      items: [
        { id: 'prod-1', name: 'Aura Pro Wireless Headphones', price: 249.99, quantity: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80' }
      ],
      total: 249.99,
      subtotal: 249.99,
      discount: 0,
      shippingFee: 0,
      paymentMethod: 'Credit Card (ending 8892)',
      status: 'Shipped',
      createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
      trackingNumber: 'FEDX-9281034'
    }
  ];

  // DOM Elements
  const productsGrid = document.getElementById('productsGrid');
  const emptyProducts = document.getElementById('emptyProducts');
  const resultCount = document.getElementById('resultCount');
  const categoryPills = document.getElementById('categoryPills');
  const sortSelect = document.getElementById('sortSelect');
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');

  // Cart DOM
  const cartToggleBtn = document.getElementById('cartToggleBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const closeCartOverlay = document.getElementById('closeCartOverlay');
  const cartBadge = document.getElementById('cartBadge');
  const drawerCartCount = document.getElementById('drawerCartCount');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartDiscount = document.getElementById('cartDiscount');
  const discountRow = document.getElementById('discountRow');
  const cartShipping = document.getElementById('cartShipping');
  const cartTotal = document.getElementById('cartTotal');
  const shippingProgressBar = document.getElementById('shippingProgressBar');
  const shippingProgressText = document.getElementById('shippingProgressText');
  const couponInput = document.getElementById('couponInput');
  const applyCouponBtn = document.getElementById('applyCouponBtn');
  const couponFeedback = document.getElementById('couponFeedback');
  const proceedToCheckoutBtn = document.getElementById('proceedToCheckoutBtn');

  // Checkout DOM
  const checkoutModal = document.getElementById('checkoutModal');
  const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutItemsList = document.getElementById('checkoutItemsList');
  const chkSubtotal = document.getElementById('chkSubtotal');
  const chkDiscount = document.getElementById('chkDiscount');
  const chkDiscountRow = document.getElementById('chkDiscountRow');
  const chkShipping = document.getElementById('chkShipping');
  const chkTotal = document.getElementById('chkTotal');

  // Order Success & Payment DOM
  const orderSuccessModal = document.getElementById('orderSuccessModal');
  const paymentLoadingState = document.getElementById('paymentLoadingState');
  const paymentSuccessState = document.getElementById('paymentSuccessState');
  const createdOrderId = document.getElementById('createdOrderId');
  const copyOrderIdBtn = document.getElementById('copyOrderIdBtn');
  const viewTrackingNowBtn = document.getElementById('viewTrackingNowBtn');
  const continueShoppingBtn = document.getElementById('continueShoppingBtn');

  // Tracking Modal DOM
  const trackingModal = document.getElementById('trackingModal');
  const closeTrackingBtn = document.getElementById('closeTrackingBtn');
  const trackOrderNavBtn = document.getElementById('trackOrderNavBtn');
  const heroTrackBtn = document.getElementById('heroTrackBtn');
  const trackingSearchForm = document.getElementById('trackingSearchForm');
  const trackOrderIdInput = document.getElementById('trackOrderIdInput');
  const trackingResult = document.getElementById('trackingResult');
  const trackingNotFound = document.getElementById('trackingNotFound');
  const trackOrderNum = document.getElementById('trackOrderNum');
  const trackStatusBadge = document.getElementById('trackStatusBadge');
  const trackDeliveryDate = document.getElementById('trackDeliveryDate');
  const trackingTimeline = document.getElementById('trackingTimeline');
  const trackItemsList = document.getElementById('trackItemsList');
  const trackOrderTotal = document.getElementById('trackOrderTotal');
  const trackShippingAddress = document.getElementById('trackShippingAddress');

  // Auth DOM
  const authBtn = document.getElementById('authBtn');
  const authBtnLabel = document.getElementById('authBtnLabel');
  const authModal = document.getElementById('authModal');
  const closeAuthBtn = document.getElementById('closeAuthBtn');
  const authFormSection = document.getElementById('authFormSection');
  const profileSection = document.getElementById('profileSection');
  const authForm = document.getElementById('authForm');
  const tabSignIn = document.getElementById('tabSignIn');
  const tabSignUp = document.getElementById('tabSignUp');
  const nameGroup = document.getElementById('nameGroup');
  const authSubmitBtn = document.getElementById('authSubmitBtn');
  const demoCustomerBtn = document.getElementById('demoCustomerBtn');
  const demoAdminBtn = document.getElementById('demoAdminBtn');
  const signOutBtn = document.getElementById('signOutBtn');
  const profileName = document.getElementById('profileName');
  const profileEmail = document.getElementById('profileEmail');
  const profileAvatar = document.getElementById('profileAvatar');
  const profileRoleBadge = document.getElementById('profileRoleBadge');
  const profileOrdersList = document.getElementById('profileOrdersList');
  const adminSwitchBtn = document.getElementById('adminSwitchBtn');

  // Admin Portal DOM
  const adminPortalNavBtn = document.getElementById('adminPortalNavBtn');
  const adminPortalView = document.getElementById('adminPortalView');
  const exitAdminBtn = document.getElementById('exitAdminBtn');
  const storefrontView = document.getElementById('storefrontView');
  const kpiRevenue = document.getElementById('kpiRevenue');
  const kpiOrdersCount = document.getElementById('kpiOrdersCount');
  const kpiProductsCount = document.getElementById('kpiProductsCount');
  const kpiLowStockCount = document.getElementById('kpiLowStockCount');
  const adminOrdersBadge = document.getElementById('adminOrdersBadge');
  const adminProductsBadge = document.getElementById('adminProductsBadge');
  const tabAdminOrders = document.getElementById('tabAdminOrders');
  const tabAdminProducts = document.getElementById('tabAdminProducts');
  const adminOrdersSection = document.getElementById('adminOrdersSection');
  const adminProductsSection = document.getElementById('adminProductsSection');
  const adminOrdersTableBody = document.getElementById('adminOrdersTableBody');
  const adminProductsTableBody = document.getElementById('adminProductsTableBody');
  const openAddProductModalBtn = document.getElementById('openAddProductModalBtn');
  const openAddProductModalBtn2 = document.getElementById('openAddProductModalBtn2');

  // Product Add / Edit Modal DOM
  const productEditModal = document.getElementById('productEditModal');
  const closeProductModalBtn = document.getElementById('closeProductModalBtn');
  const productEditForm = document.getElementById('productEditForm');
  const productModalTitle = document.getElementById('productModalTitle');
  const editProductId = document.getElementById('editProductId');
  const prodNameInput = document.getElementById('prodNameInput');
  const prodCategoryInput = document.getElementById('prodCategoryInput');
  const prodPriceInput = document.getElementById('prodPriceInput');
  const prodStockInput = document.getElementById('prodStockInput');
  const prodImageInput = document.getElementById('prodImageInput');
  const prodDescInput = document.getElementById('prodDescInput');

  // Quick View DOM
  const quickViewModal = document.getElementById('quickViewModal');
  const closeQuickViewBtn = document.getElementById('closeQuickViewBtn');
  const quickViewContent = document.getElementById('quickViewContent');

  // Toast Container
  const toastContainer = document.getElementById('toastContainer');

  // ==========================================================================
  // Initialization
  // ==========================================================================
  function init() {
    loadStoredData();
    renderProducts();
    updateCartUI();
    updateAuthUI();
    attachEventListeners();

    // Check if URL has tracking hash from Admin
    if (window.location.hash.startsWith('#track-')) {
      const orderId = window.location.hash.replace('#track-', '');
      setTimeout(() => openTrackingModal(orderId), 200);
    }

    // Real-time storage sync across tabs
    window.addEventListener('storage', (e) => {
      if (e.key === 'shop_orders' || e.key === 'shop_products') {
        loadStoredData();
        renderProducts();
        updateCartUI();
        if (trackingModal && trackingModal.classList.contains('is-open')) {
          lookupOrder(trackOrderIdInput.value);
        }
      }
    });
  }

  function loadStoredData() {
    // Products
    try {
      const savedProducts = localStorage.getItem('shop_products');
      products = savedProducts ? JSON.parse(savedProducts) : [...INITIAL_PRODUCTS];
    } catch (_) {
      products = [...INITIAL_PRODUCTS];
    }

    // Cart
    try {
      const savedCart = localStorage.getItem('shop_cart');
      cart = savedCart ? JSON.parse(savedCart) : [];
    } catch (_) {
      cart = [];
    }

    // Orders
    try {
      const savedOrders = localStorage.getItem('shop_orders');
      orders = savedOrders ? JSON.parse(savedOrders) : [...DEFAULT_ORDERS];
    } catch (_) {
      orders = [...DEFAULT_ORDERS];
    }

    // Current User
    try {
      const savedUser = localStorage.getItem('shop_user');
      currentUser = savedUser ? JSON.parse(savedUser) : null;
    } catch (_) {
      currentUser = null;
    }
  }

  function saveProducts() {
    try {
      localStorage.setItem('shop_products', JSON.stringify(products));
    } catch (_) {}
  }

  function saveCart() {
    try {
      localStorage.setItem('shop_cart', JSON.stringify(cart));
    } catch (_) {}
  }

  function saveOrders() {
    try {
      localStorage.setItem('shop_orders', JSON.stringify(orders));
    } catch (_) {}
  }

  function saveUser() {
    try {
      if (currentUser) {
        localStorage.setItem('shop_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('shop_user');
      }
    } catch (_) {}
  }

  // ==========================================================================
  // Product Catalog Rendering & Filtering
  // ==========================================================================
  function renderProducts() {
    let filtered = products.filter((prod) => {
      const matchesCategory = activeCategory === 'all' || prod.category.toLowerCase() === activeCategory.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || prod.name.toLowerCase().includes(q) || prod.description.toLowerCase().includes(q) || prod.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    // Sorting
    if (activeSort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (activeSort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    resultCount.textContent = `${filtered.length} Product${filtered.length === 1 ? '' : 's'}`;

    if (filtered.length === 0) {
      productsGrid.style.display = 'none';
      emptyProducts.style.display = 'block';
      return;
    }

    productsGrid.style.display = 'grid';
    emptyProducts.style.display = 'none';

    productsGrid.innerHTML = filtered.map((prod) => `
      <div class="product-card" data-id="${prod.id}">
        <div class="card-img-wrap" onclick="window.shopApp.openQuickView('${prod.id}')">
          <img src="${prod.image}" alt="${prod.name}" class="card-img" loading="lazy">
          ${prod.tags && prod.tags.length > 0 ? `<span class="card-tag">${prod.tags[0]}</span>` : ''}
          <button class="quick-view-badge-btn" type="button">Quick View</button>
        </div>

        <div class="card-body">
          <span class="card-category">${prod.category}</span>
          <h3 class="card-title" onclick="window.shopApp.openQuickView('${prod.id}')">${prod.name}</h3>

          <div class="card-rating">
            <span class="star-icon">★</span>
            <strong>${prod.rating}</strong>
            <span>(${prod.reviewsCount || 24})</span>
          </div>

          <div class="card-price-row">
            <span class="card-price">$${prod.price.toFixed(2)}</span>
            ${prod.originalPrice ? `<span class="card-old-price">$${prod.originalPrice.toFixed(2)}</span>` : ''}
          </div>

          <div class="card-stock-status">
            ${prod.stock > 5 ? `<span class="stock-in">● In Stock (${prod.stock})</span>` : prod.stock > 0 ? `<span class="stock-low">● Only ${prod.stock} left!</span>` : `<span style="color:var(--danger)">● Out of Stock</span>`}
          </div>

          <button class="card-add-btn" type="button" onclick="window.shopApp.addToCart('${prod.id}')" ${prod.stock === 0 ? 'disabled' : ''}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
            </svg>
            <span>${prod.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    `).join('');
  }

  // Quick View Modal
  function openQuickView(productId) {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;

    quickViewContent.innerHTML = `
      <div style="aspect-ratio:1; background:var(--bg-subtle); border-radius:var(--radius-md); overflow:hidden;">
        <img src="${prod.image}" alt="${prod.name}" style="width:100%; height:100%; object-fit:cover;">
      </div>
      <div style="display:flex; flex-direction:column; gap:0.9rem;">
        <span class="card-category">${prod.category}</span>
        <h2 style="font-size:1.5rem; font-weight:800; line-height:1.2;">${prod.name}</h2>
        <div class="card-rating">
          <span class="star-icon">★</span>
          <strong>${prod.rating}</strong>
          <span>(${prod.reviewsCount || 24} customer reviews)</span>
        </div>
        <div class="card-price-row">
          <span class="card-price" style="font-size:1.6rem;">$${prod.price.toFixed(2)}</span>
          ${prod.originalPrice ? `<span class="card-old-price" style="font-size:1.1rem;">$${prod.originalPrice.toFixed(2)}</span>` : ''}
        </div>
        <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6;">${prod.description}</p>
        <div style="margin-top:auto; display:flex; gap:0.75rem;">
          <button class="primary-btn flex-1" style="padding:0.85rem; font-weight:700;" onclick="window.shopApp.addToCart('${prod.id}'); window.shopApp.closeQuickView();">Add to Cart</button>
        </div>
      </div>
    `;

    quickViewModal.classList.add('is-open');
    quickViewModal.setAttribute('aria-hidden', 'false');
  }

  function closeQuickView() {
    quickViewModal.classList.remove('is-open');
    quickViewModal.setAttribute('aria-hidden', 'true');
  }

  // ==========================================================================
  // Cart Logic & Calculations
  // ==========================================================================
  function addToCart(productId, qty = 1) {
    const prod = products.find((p) => p.id === productId);
    if (!prod || prod.stock <= 0) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      if (existing.quantity + qty <= prod.stock) {
        existing.quantity += qty;
      } else {
        showToast(`Only ${prod.stock} units available in stock.`, 'error');
        return;
      }
    } else {
      cart.push({
        id: prod.id,
        name: prod.name,
        price: prod.price,
        image: prod.image,
        quantity: qty
      });
    }

    saveCart();
    updateCartUI();
    openCartDrawer();
    showToast(`Added "${prod.name}" to your cart!`, 'success');
  }

  function updateQuantity(productId, delta) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;

    const prod = products.find((p) => p.id === productId);
    const newQty = item.quantity + delta;

    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }

    if (prod && newQty > prod.stock) {
      showToast(`Cannot add more: Max available stock is ${prod.stock}`, 'error');
      return;
    }

    item.quantity = newQty;
    saveCart();
    updateCartUI();
  }

  function removeFromCart(productId) {
    cart = cart.filter((i) => i.id !== productId);
    saveCart();
    updateCartUI();
    showToast('Item removed from cart', 'success');
  }

  function calculateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    let discount = 0;
    if (appliedPromo) {
      if (appliedPromo.discountPercent) {
        discount = (subtotal * appliedPromo.discountPercent) / 100;
      }
    }

    // Shipping rules: Free over $50, else $5.00 (unless promo code gives free shipping)
    let shipping = subtotal >= 50 || subtotal === 0 || (appliedPromo && appliedPromo.freeShipping) ? 0 : 5.0;

    const total = Math.max(0, subtotal - discount + shipping);

    return { subtotal, discount, shipping, total };
  }

  function updateCartUI() {
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartBadge.textContent = totalCount;
    drawerCartCount.textContent = `${totalCount} item${totalCount === 1 ? '' : 's'}`;

    const { subtotal, discount, shipping, total } = calculateCartTotals();

    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTotal.textContent = `$${total.toFixed(2)}`;
    cartShipping.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;

    if (discount > 0) {
      discountRow.style.display = 'flex';
      cartDiscount.textContent = `-$${discount.toFixed(2)}`;
    } else {
      discountRow.style.display = 'none';
    }

    // Free shipping threshold progress bar ($50 goal)
    const threshold = 50;
    if (subtotal >= threshold || totalCount === 0) {
      shippingProgressBar.style.width = '100%';
      shippingProgressText.textContent = totalCount === 0 ? 'Add $50.00 more for Free Shipping' : '🎉 You unlocked Free Shipping!';
    } else {
      const remaining = threshold - subtotal;
      const pct = Math.min(100, (subtotal / threshold) * 100);
      shippingProgressBar.style.width = `${pct}%`;
      shippingProgressText.textContent = `Add $${remaining.toFixed(2)} more for Free Shipping`;
    }

    // Render items list
    if (cart.length === 0) {
      cartItemsList.innerHTML = `
        <div class="empty-cart-state">
          <div class="empty-cart-icon">🛒</div>
          <p><strong>Your cart is currently empty</strong></p>
          <p style="font-size:0.85rem; margin-top:0.35rem;">Discover our featured audio, gadgets, and accessories.</p>
        </div>
      `;
      proceedToCheckoutBtn.disabled = true;
      proceedToCheckoutBtn.style.opacity = '0.5';
    } else {
      proceedToCheckoutBtn.disabled = false;
      proceedToCheckoutBtn.style.opacity = '1';
      cartItemsList.innerHTML = cart.map((item) => `
        <div class="cart-item-row">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-details">
            <span class="cart-item-title">${item.name}</span>
            <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
            <div class="cart-item-controls">
              <div class="qty-stepper">
                <button class="qty-btn" type="button" onclick="window.shopApp.updateQuantity('${item.id}', -1)">−</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn" type="button" onclick="window.shopApp.updateQuantity('${item.id}', 1)">+</button>
              </div>
              <button class="remove-item-btn" type="button" onclick="window.shopApp.removeFromCart('${item.id}')">Remove</button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  function applyCoupon() {
    const code = couponInput.value.trim().toUpperCase();
    if (!code) return;

    if (PROMO_CODES[code]) {
      appliedPromo = PROMO_CODES[code];
      couponFeedback.className = 'coupon-feedback success';
      couponFeedback.textContent = `✔ Coupon "${code}" applied: ${appliedPromo.description}`;
      updateCartUI();
      showToast(`Coupon ${code} applied!`, 'success');
    } else {
      couponFeedback.className = 'coupon-feedback error';
      couponFeedback.textContent = '✖ Invalid coupon code. Try WELCOME20 or SAVE10';
    }
  }

  function openCartDrawer() {
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeCartDrawer() {
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
  }

  // ==========================================================================
  // Checkout & Payment Simulation
  // ==========================================================================
  function openCheckout() {
    if (cart.length === 0) return;
    closeCartDrawer();

    // Auto-fill if user logged in
    if (currentUser) {
      document.getElementById('custName').value = currentUser.name || '';
      document.getElementById('custEmail').value = currentUser.email || '';
    }

    renderCheckoutSummary();
    checkoutModal.classList.add('is-open');
    checkoutModal.setAttribute('aria-hidden', 'false');
  }

  function closeCheckout() {
    checkoutModal.classList.remove('is-open');
    checkoutModal.setAttribute('aria-hidden', 'true');
  }

  function renderCheckoutSummary() {
    const { subtotal, discount, shipping, total } = calculateCartTotals();

    checkoutItemsList.innerHTML = cart.map((item) => `
      <div class="chk-item-row">
        <span>${item.name} × ${item.quantity}</span>
        <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
      </div>
    `).join('');

    chkSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    chkShipping.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    chkTotal.textContent = `$${total.toFixed(2)}`;

    if (discount > 0) {
      chkDiscountRow.style.display = 'flex';
      chkDiscount.textContent = `-$${discount.toFixed(2)}`;
    } else {
      chkDiscountRow.style.display = 'none';
    }
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('custName').value;
    const email = document.getElementById('custEmail').value;
    const address = document.getElementById('custAddress').value;
    const city = document.getElementById('custCity').value;
    const postal = document.getElementById('custPostal').value;
    const shippingMethodEl = document.querySelector('input[name="shippingMethod"]:checked');
    const shippingMethod = shippingMethodEl ? shippingMethodEl.value : 'standard';

    closeCheckout();

    // Show Payment Processing Overlay
    orderSuccessModal.classList.add('is-open');
    orderSuccessModal.setAttribute('aria-hidden', 'false');
    paymentLoadingState.style.display = 'block';
    paymentSuccessState.style.display = 'none';

    // Simulate 1.4s gateway security validation
    setTimeout(() => {
      const orderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
      const { subtotal, discount, shipping, total } = calculateCartTotals();
      const extraShipping = shippingMethod === 'express' ? 12 : shipping;
      const grandTotal = total + (shippingMethod === 'express' ? 12 : 0);

      const newOrder = {
        id: orderId,
        customer: { name, email, address, city, postal },
        items: [...cart],
        subtotal,
        discount,
        shippingFee: extraShipping,
        total: grandTotal,
        paymentMethod: activePaymentMethod === 'card' ? 'Credit Card (ending 8892)' : activePaymentMethod === 'paypal' ? 'PayPal Express' : 'Cash on Delivery',
        status: 'Confirmed',
        createdAt: new Date().toISOString(),
        trackingNumber: `FEDX-${Math.floor(1000000 + Math.random() * 9000000)}`
      };

      // Reduce stock for products
      cart.forEach((cartItem) => {
        const prod = products.find((p) => p.id === cartItem.id);
        if (prod) {
          prod.stock = Math.max(0, prod.stock - cartItem.quantity);
        }
      });
      saveProducts();

      // Add to orders
      orders.unshift(newOrder);
      saveOrders();

      // Empty cart
      cart = [];
      appliedPromo = null;
      saveCart();
      updateCartUI();
      renderProducts();

      // Show Success State
      createdOrderId.textContent = `#${orderId}`;
      paymentLoadingState.style.display = 'none';
      paymentSuccessState.style.display = 'block';

      showToast(`Order #${orderId} confirmed successfully!`, 'success');
    }, 1400);
  }

  // ==========================================================================
  // Order Tracking
  // ==========================================================================
  function openTrackingModal(prefillOrderId = '') {
    trackingModal.classList.add('is-open');
    trackingModal.setAttribute('aria-hidden', 'false');

    if (prefillOrderId) {
      trackOrderIdInput.value = prefillOrderId;
      lookupOrder(prefillOrderId);
    } else if (orders.length > 0) {
      trackOrderIdInput.value = orders[0].id;
      lookupOrder(orders[0].id);
    }
  }

  function closeTrackingModal() {
    trackingModal.classList.remove('is-open');
    trackingModal.setAttribute('aria-hidden', 'true');
  }

  function lookupOrder(orderIdQuery) {
    const cleanId = orderIdQuery.trim().toUpperCase().replace('#', '');
    const found = orders.find((o) => o.id.toUpperCase() === cleanId);

    if (!found) {
      trackingResult.style.display = 'none';
      trackingNotFound.style.display = 'block';
      return;
    }

    trackingNotFound.style.display = 'none';
    trackingResult.style.display = 'block';

    trackOrderNum.textContent = `#${found.id}`;
    trackStatusBadge.textContent = found.status;
    trackStatusBadge.className = `status-badge badge-${found.status.toLowerCase().replace(/ /g, '_')}`;

    trackOrderTotal.textContent = `$${found.total.toFixed(2)}`;
    trackShippingAddress.textContent = `Delivering to: ${found.customer.address}, ${found.customer.city}`;

    // Timeline Steps
    const steps = [
      { key: 'Placed', label: 'Order Placed' },
      { key: 'Confirmed', label: 'Confirmed' },
      { key: 'Processing', label: 'Processing' },
      { key: 'Shipped', label: 'In Transit' },
      { key: 'Delivered', label: 'Delivered' }
    ];

    const statusOrder = {
      'Pending': 0,
      'Placed': 1,
      'Confirmed': 2,
      'Processing': 3,
      'Shipped': 4,
      'Out for Delivery': 4,
      'Delivered': 5
    };

    const currentStepIndex = statusOrder[found.status] || 1;

    trackingTimeline.innerHTML = steps.map((step, idx) => {
      const isCompleted = idx + 1 < currentStepIndex;
      const isActive = idx + 1 === currentStepIndex;
      let stateClass = '';
      if (isCompleted) stateClass = 'completed';
      if (isActive) stateClass = 'active';

      return `
        <div class="step-node ${stateClass}">
          <div class="step-circle">${isCompleted ? '✓' : idx + 1}</div>
          <span class="step-title">${step.label}</span>
          <span class="step-time">${isCompleted ? 'Done' : isActive ? 'In Progress' : 'Pending'}</span>
        </div>
      `;
    }).join('');

    // Items list
    trackItemsList.innerHTML = found.items.map((item) => `
      <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
        <span>${item.name} × ${item.quantity}</span>
        <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
      </div>
    `).join('');
  }

  // ==========================================================================
  // Customer Auth & Profile
  // ==========================================================================
  function openAuthModal() {
    authModal.classList.add('is-open');
    authModal.setAttribute('aria-hidden', 'false');
    updateAuthUI();
  }

  function closeAuthModal() {
    authModal.classList.remove('is-open');
    authModal.setAttribute('aria-hidden', 'true');
  }

  function updateAuthUI() {
    if (currentUser) {
      authBtnLabel.textContent = currentUser.name.split(' ')[0];
      authFormSection.style.display = 'none';
      profileSection.style.display = 'block';

      profileName.textContent = currentUser.name;
      profileEmail.textContent = currentUser.email;
      profileAvatar.textContent = currentUser.name.charAt(0).toUpperCase();
      profileRoleBadge.textContent = currentUser.role === 'admin' ? 'Administrator' : 'Customer';

      if (currentUser.role === 'admin') {
        adminSwitchBtn.style.display = 'block';
      } else {
        adminSwitchBtn.style.display = 'none';
      }

      // Customer orders
      const userOrders = orders.filter((o) => o.customer.email.toLowerCase() === currentUser.email.toLowerCase());
      if (userOrders.length === 0) {
        profileOrdersList.innerHTML = '<p class="empty-orders-text">You haven\'t placed any orders yet.</p>';
      } else {
        profileOrdersList.innerHTML = userOrders.map((o) => `
          <div class="user-order-card">
            <div>
              <strong>#${o.id}</strong> &bull; $${o.total.toFixed(2)}
              <div style="font-size:0.75rem; color:var(--text-muted);">${new Date(o.createdAt).toLocaleDateString()}</div>
            </div>
            <button class="primary-btn btn-sm" onclick="window.shopApp.openTrackingModal('${o.id}'); window.shopApp.closeAuthModal();">Track</button>
          </div>
        `).join('');
      }
    } else {
      authBtnLabel.textContent = 'Sign In';
      authFormSection.style.display = 'block';
      profileSection.style.display = 'none';
    }
  }

  function loginUser(name, email, role = 'customer') {
    currentUser = { name, email, role };
    saveUser();
    updateAuthUI();
    showToast(`Signed in as ${name} (${role})`, 'success');
  }

  function logoutUser() {
    currentUser = null;
    saveUser();
    updateAuthUI();
    showToast('Signed out successfully', 'success');
  }

  // ==========================================================================
  // Admin Portal & Management
  // ==========================================================================
  function openAdminPortal() {
    storefrontView.style.display = 'none';
    adminPortalView.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderAdminDashboard();
  }

  function exitAdminPortal() {
    adminPortalView.style.display = 'none';
    storefrontView.style.display = 'block';
  }

  function renderAdminDashboard() {
    // Calculate KPIs
    const totalRev = orders.reduce((sum, o) => sum + o.total, 0);
    const lowStock = products.filter((p) => p.stock <= 5).length;

    kpiRevenue.textContent = `$${totalRev.toFixed(2)}`;
    kpiOrdersCount.textContent = orders.length;
    kpiProductsCount.textContent = products.length;
    kpiLowStockCount.textContent = lowStock;

    adminOrdersBadge.textContent = orders.length;
    adminProductsBadge.textContent = products.length;

    renderAdminOrdersTable();
    renderAdminProductsTable();
  }

  function renderAdminOrdersTable() {
    if (orders.length === 0) {
      adminOrdersTableBody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:2rem;">No orders yet.</td></tr>';
      return;
    }

    adminOrdersTableBody.innerHTML = orders.map((o) => `
      <tr>
        <td><strong>#${o.id}</strong></td>
        <td>
          <div>${o.customer.name}</div>
          <small style="color:var(--text-muted);">${o.customer.email}</small>
        </td>
        <td>${new Date(o.createdAt).toLocaleDateString()}</td>
        <td>${o.items.length} item${o.items.length === 1 ? '' : 's'}</td>
        <td><strong>$${o.total.toFixed(2)}</strong></td>
        <td><small>${o.paymentMethod}</small></td>
        <td>
          <select class="admin-status-select" onchange="window.shopApp.updateOrderStatus('${o.id}', this.value)">
            <option value="Confirmed" ${o.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
            <option value="Processing" ${o.status === 'Processing' ? 'selected' : ''}>Processing</option>
            <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
            <option value="Out for Delivery" ${o.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
            <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
          </select>
        </td>
        <td>
          <button class="admin-action-btn" onclick="window.shopApp.openTrackingModal('${o.id}')">View Tracking</button>
        </td>
      </tr>
    `).join('');
  }

  function updateOrderStatus(orderId, newStatus) {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;

    order.status = newStatus;
    saveOrders();
    showToast(`Order #${orderId} updated to ${newStatus}`, 'success');
  }

  function renderAdminProductsTable() {
    adminProductsTableBody.innerHTML = products.map((p) => `
      <tr>
        <td>
          <div style="display:flex; align-items:center; gap:0.75rem;">
            <img src="${p.image}" alt="" style="width:40px; height:40px; border-radius:6px; object-fit:cover;">
            <strong>${p.name}</strong>
          </div>
        </td>
        <td>${p.category}</td>
        <td>$${p.price.toFixed(2)}</td>
        <td>${p.stock} units</td>
        <td>
          <span class="status-badge ${p.stock > 5 ? 'badge-delivered' : p.stock > 0 ? 'badge-pending' : 'badge-danger'}">
            ${p.stock > 5 ? 'In Stock' : p.stock > 0 ? 'Low Stock' : 'Out of Stock'}
          </span>
        </td>
        <td>
          <button class="admin-action-btn" onclick="window.shopApp.openEditProductModal('${p.id}')">Edit</button>
          <button class="admin-action-btn delete" onclick="window.shopApp.deleteProduct('${p.id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  function openAddProductModal() {
    productModalTitle.textContent = 'Add New Product';
    productEditForm.reset();
    editProductId.value = '';
    prodImageInput.value = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80';
    productEditModal.classList.add('is-open');
  }

  function openEditProductModal(productId) {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;

    productModalTitle.textContent = 'Edit Product';
    editProductId.value = prod.id;
    prodNameInput.value = prod.name;
    prodCategoryInput.value = prod.category;
    prodPriceInput.value = prod.price;
    prodStockInput.value = prod.stock;
    prodImageInput.value = prod.image;
    prodDescInput.value = prod.description;

    productEditModal.classList.add('is-open');
  }

  function closeProductModal() {
    productEditModal.classList.remove('is-open');
  }

  function handleProductSave(e) {
    e.preventDefault();

    const id = editProductId.value;
    const name = prodNameInput.value.trim();
    const category = prodCategoryInput.value;
    const price = parseFloat(prodPriceInput.value);
    const stock = parseInt(prodStockInput.value, 10);
    const image = prodImageInput.value.trim();
    const description = prodDescInput.value.trim();

    if (id) {
      // Editing existing
      const p = products.find((prod) => prod.id === id);
      if (p) {
        p.name = name;
        p.category = category;
        p.price = price;
        p.stock = stock;
        p.image = image;
        p.description = description;
      }
      showToast('Product updated successfully', 'success');
    } else {
      // Adding new
      const newProd = {
        id: `prod-${Date.now()}`,
        name,
        category,
        price,
        stock,
        image,
        description,
        rating: 5.0,
        reviewsCount: 1,
        featured: false,
        tags: ['New Arrival']
      };
      products.unshift(newProd);
      showToast('New product added to catalog', 'success');
    }

    saveProducts();
    renderProducts();
    renderAdminProductsTable();
    closeProductModal();
  }

  function deleteProduct(productId) {
    if (!confirm('Are you sure you want to remove this product from the catalog?')) return;

    products = products.filter((p) => p.id !== productId);
    saveProducts();
    renderProducts();
    renderAdminProductsTable();
    showToast('Product removed', 'success');
  }

  // ==========================================================================
  // Toast Notifications
  // ==========================================================================
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // ==========================================================================
  // Event Listeners
  // ==========================================================================
  function attachEventListeners() {
    // Category filtering
    categoryPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-pill');
      if (!btn) return;
      categoryPills.querySelectorAll('.cat-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderProducts();
    });

    // Sorting
    sortSelect.addEventListener('change', (e) => {
      activeSort = e.target.value;
      renderProducts();
    });

    // Search
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
      renderProducts();
    });

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      clearSearchBtn.style.display = 'none';
      renderProducts();
    });

    // Cart Drawer triggers
    cartToggleBtn.addEventListener('click', openCartDrawer);
    closeCartBtn.addEventListener('click', closeCartDrawer);
    closeCartOverlay.addEventListener('click', closeCartDrawer);

    // Apply coupon
    applyCouponBtn.addEventListener('click', applyCoupon);
    couponInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyCoupon();
      }
    });

    // Checkout triggers
    proceedToCheckoutBtn.addEventListener('click', openCheckout);
    closeCheckoutBtn.addEventListener('click', closeCheckout);
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    // Payment method tabs
    document.querySelectorAll('.pay-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.pay-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        activePaymentMethod = tab.dataset.pay;

        document.getElementById('cardFieldsSection').style.display = activePaymentMethod === 'card' ? 'block' : 'none';
        document.getElementById('paypalSection').style.display = activePaymentMethod === 'paypal' ? 'block' : 'none';
        document.getElementById('codSection').style.display = activePaymentMethod === 'cod' ? 'block' : 'none';
      });
    });

    // Card input auto-format
    const cardInput = document.getElementById('cardNumber');
    if (cardInput) {
      cardInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '').substring(0, 16);
        e.target.value = val.replace(/(\d{4})(?=\d)/g, '$1 ');
      });
    }

    const expiryInput = document.getElementById('cardExpiry');
    if (expiryInput) {
      expiryInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '').substring(0, 4);
        if (val.length >= 2) {
          e.target.value = val.substring(0, 2) + '/' + val.substring(2);
        } else {
          e.target.value = val;
        }
      });
    }

    // Success Modal actions
    copyOrderIdBtn.addEventListener('click', () => {
      const orderId = createdOrderId.textContent.replace('#', '');
      navigator.clipboard.writeText(orderId).then(() => {
        showToast('Order ID copied to clipboard!', 'success');
      });
    });

    viewTrackingNowBtn.addEventListener('click', () => {
      orderSuccessModal.classList.remove('is-open');
      const orderId = createdOrderId.textContent.replace('#', '');
      openTrackingModal(orderId);
    });

    continueShoppingBtn.addEventListener('click', () => {
      orderSuccessModal.classList.remove('is-open');
    });

    // Tracking triggers
    trackOrderNavBtn.addEventListener('click', () => openTrackingModal());
    heroTrackBtn.addEventListener('click', () => openTrackingModal());
    closeTrackingBtn.addEventListener('click', closeTrackingModal);

    trackingSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      lookupOrder(trackOrderIdInput.value);
    });

    // Auth triggers
    authBtn.addEventListener('click', openAuthModal);
    closeAuthBtn.addEventListener('click', closeAuthModal);

    tabSignIn.addEventListener('click', () => {
      tabSignIn.classList.add('active');
      tabSignUp.classList.remove('active');
      nameGroup.style.display = 'none';
      authSubmitBtn.textContent = 'Sign In';
    });

    tabSignUp.addEventListener('click', () => {
      tabSignUp.classList.add('active');
      tabSignIn.classList.remove('active');
      nameGroup.style.display = 'block';
      authSubmitBtn.textContent = 'Create Account';
    });

    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('authEmail').value;
      const name = document.getElementById('authName').value || email.split('@')[0];
      loginUser(name, email, 'customer');
      closeAuthModal();
    });

    demoCustomerBtn.addEventListener('click', () => {
      loginUser('Alex Johnson', 'alex@example.com', 'customer');
      closeAuthModal();
    });

    demoAdminBtn.addEventListener('click', () => {
      loginUser('Sarah Connor', 'admin@shopcraft.com', 'admin');
      closeAuthModal();
      window.location.href = 'admin.html';
    });

    signOutBtn.addEventListener('click', logoutUser);
    adminSwitchBtn.addEventListener('click', () => {
      closeAuthModal();
      openAdminPortal();
    });

    // Admin Portal triggers
    adminPortalNavBtn.addEventListener('click', openAdminPortal);
    exitAdminBtn.addEventListener('click', exitAdminPortal);

    tabAdminOrders.addEventListener('click', () => {
      tabAdminOrders.classList.add('active');
      tabAdminProducts.classList.remove('active');
      adminOrdersSection.style.display = 'block';
      adminProductsSection.style.display = 'none';
      openAddProductModalBtn.style.display = 'none';
    });

    tabAdminProducts.addEventListener('click', () => {
      tabAdminProducts.classList.add('active');
      tabAdminOrders.classList.remove('active');
      adminOrdersSection.style.display = 'none';
      adminProductsSection.style.display = 'block';
      openAddProductModalBtn.style.display = 'inline-flex';
    });

    openAddProductModalBtn.addEventListener('click', openAddProductModal);
    openAddProductModalBtn2.addEventListener('click', openAddProductModal);
    closeProductModalBtn.addEventListener('click', closeProductModal);
    productEditForm.addEventListener('submit', handleProductSave);

    // Quick View
    closeQuickViewBtn.addEventListener('click', closeQuickView);

    // Footer links
    document.getElementById('footerShopLink').addEventListener('click', (e) => {
      e.preventDefault();
      exitAdminPortal();
      window.scrollTo({ top: document.getElementById('catalogSection').offsetTop - 60, behavior: 'smooth' });
    });
    document.getElementById('footerCartLink').addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
    document.getElementById('footerTrackLink').addEventListener('click', (e) => {
      e.preventDefault();
      openTrackingModal();
    });
    document.getElementById('footerAdminLink').addEventListener('click', (e) => {
      e.preventDefault();
      openAdminPortal();
    });

    document.getElementById('homeLogoBtn').addEventListener('click', (e) => {
      e.preventDefault();
      exitAdminPortal();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Expose global methods for inline HTML onclick calls
  window.shopApp = {
    addToCart,
    updateQuantity,
    removeFromCart,
    openQuickView,
    closeQuickView,
    openTrackingModal,
    closeAuthModal,
    updateOrderStatus,
    openEditProductModal,
    deleteProduct
  };

  // Run on start
  init();
})();
