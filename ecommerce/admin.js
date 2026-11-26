/**
 * ShopNova Merchant Admin Engine
 * Real-time order fulfillment, inventory management, analytics, and cross-tab storage sync
 */

(function () {
  'use strict';

  // State
  let products = [];
  let orders = [];
  let activeTab = 'overview';
  let orderFilter = 'all';
  let orderSearchQuery = '';
  let productFilter = 'all';
  let productSearchQuery = '';

  // DOM Elements - Navigation & Headers
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item[data-tab]');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const pageTitle = document.getElementById('pageTitle');
  const navOrdersBadge = document.getElementById('navOrdersBadge');
  const navProductsBadge = document.getElementById('navProductsBadge');

  // KPI Elements
  const kpiRevenueVal = document.getElementById('kpiRevenueVal');
  const kpiOrdersVal = document.getElementById('kpiOrdersVal');
  const kpiOrdersRate = document.getElementById('kpiOrdersRate');
  const kpiPendingSub = document.getElementById('kpiPendingSub');
  const kpiProductsVal = document.getElementById('kpiProductsVal');
  const kpiLowStockVal = document.getElementById('kpiLowStockVal');
  const kpiStockHealth = document.getElementById('kpiStockHealth');
  const categoryBarsContainer = document.getElementById('categoryBarsContainer');

  // Overview Table
  const overviewOrdersTableBody = document.getElementById('overviewOrdersTableBody');
  const viewAllOrdersBtn = document.getElementById('viewAllOrdersBtn');

  // Orders Table & Filter
  const fullOrdersTableBody = document.getElementById('fullOrdersTableBody');
  const orderFilterPills = document.getElementById('orderFilterPills');
  const orderSearchInput = document.getElementById('orderSearchInput');
  const countAllOrders = document.getElementById('countAllOrders');

  // Products Table & Filter
  const fullProductsTableBody = document.getElementById('fullProductsTableBody');
  const prodCategoryFilter = document.getElementById('prodCategoryFilter');
  const productSearchInput = document.getElementById('productSearchInput');

  // Modals
  const productModal = document.getElementById('productModal');
  const closeProductModalBtn = document.getElementById('closeProductModalBtn');
  const cancelProductBtn = document.getElementById('cancelProductBtn');
  const productForm = document.getElementById('productForm');
  const modalProductTitle = document.getElementById('modalProductTitle');
  const formProductId = document.getElementById('formProductId');
  const formProdName = document.getElementById('formProdName');
  const formProdCategory = document.getElementById('formProdCategory');
  const formProdPrice = document.getElementById('formProdPrice');
  const formProdStock = document.getElementById('formProdStock');
  const formProdTag = document.getElementById('formProdTag');
  const formProdImage = document.getElementById('formProdImage');
  const formImgPreview = document.getElementById('formImgPreview');
  const imgPreviewText = document.getElementById('imgPreviewText');
  const formProdDesc = document.getElementById('formProdDesc');

  // Action Buttons
  const headerAddProductBtn = document.getElementById('headerAddProductBtn');
  const openAddProdBtn = document.getElementById('openAddProdBtn');
  const qaAddProduct = document.getElementById('qaAddProduct');
  const qaViewOrders = document.getElementById('qaViewOrders');

  // Order Details Modal
  const orderDetailModal = document.getElementById('orderDetailModal');
  const closeOrderModalBtn = document.getElementById('closeOrderModalBtn');
  const closeOrderModalBtn2 = document.getElementById('closeOrderModalBtn2');
  const invoiceOrderTitle = document.getElementById('invoiceOrderTitle');
  const invoiceBody = document.getElementById('invoiceBody');
  const openLiveTrackBtn = document.getElementById('openLiveTrackBtn');

  // Toast
  const adminToastContainer = document.getElementById('adminToastContainer');

  // Analytics Elements
  const paymentBreakdownList = document.getElementById('paymentBreakdownList');
  const topProductsList = document.getElementById('topProductsList');

  // Active inspected order id
  let currentInspectedOrderId = null;

  // Initialize
  function init() {
    loadData();
    renderAll();
    attachEventListeners();

    // Listen for storage changes from storefront tab
    window.addEventListener('storage', (e) => {
      if (e.key === 'shop_orders' || e.key === 'shop_products') {
        loadData();
        renderAll();
        showToast('Data synced from live storefront!', 'info');
      }
    });
  }

  function loadData() {
    // Products
    try {
      const savedProducts = localStorage.getItem('shop_products');
      products = savedProducts ? JSON.parse(savedProducts) : [...INITIAL_PRODUCTS];
    } catch (_) {
      products = (typeof INITIAL_PRODUCTS !== 'undefined') ? [...INITIAL_PRODUCTS] : [];
    }

    // Orders
    try {
      const savedOrders = localStorage.getItem('shop_orders');
      if (savedOrders) {
        orders = JSON.parse(savedOrders);
      } else {
        orders = [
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
        saveOrders();
      }
    } catch (_) {
      orders = [];
    }
  }

  function saveOrders() {
    try {
      localStorage.setItem('shop_orders', JSON.stringify(orders));
    } catch (_) {}
  }

  function saveProducts() {
    try {
      localStorage.setItem('shop_products', JSON.stringify(products));
    } catch (_) {}
  }

  function renderAll() {
    updateBadges();
    renderKPIs();
    renderCategoryBars();
    renderOverviewOrders();
    renderFullOrders();
    renderFullProducts();
    renderAnalytics();
  }

  function updateBadges() {
    navOrdersBadge.textContent = orders.length;
    navProductsBadge.textContent = products.length;
    countAllOrders.textContent = orders.length;
  }

  // ==========================================================================
  // KPIs & Overview
  // ==========================================================================
  function renderKPIs() {
    const totalRev = orders.reduce((sum, o) => sum + (o.total || 0), 0);
    const lowStockCount = products.filter((p) => p.stock <= 5).length;
    const deliveredCount = orders.filter((o) => o.status === 'Delivered').length;
    const pendingDelivery = orders.filter((o) => o.status !== 'Delivered').length;

    kpiRevenueVal.textContent = `$${totalRev.toFixed(2)}`;
    kpiOrdersVal.textContent = orders.length;
    kpiProductsVal.textContent = products.length;

    if (orders.length > 0) {
      const rate = Math.round((deliveredCount / orders.length) * 100);
      kpiOrdersRate.textContent = `${rate}% fulfilled`;
      kpiPendingSub.textContent = `${pendingDelivery} awaiting delivery`;
    } else {
      kpiOrdersRate.textContent = `0%`;
      kpiPendingSub.textContent = `No orders placed yet`;
    }

    kpiLowStockVal.textContent = `${lowStockCount} Low Stock`;
    kpiStockHealth.textContent = lowStockCount === 0 ? 'Optimal' : `${lowStockCount} Need Restock`;
  }

  function renderCategoryBars() {
    const categories = ['Audio', 'Electronics', 'Accessories', 'Home & Office', 'Footwear'];
    const catSales = {};
    categories.forEach((c) => catSales[c] = 0);

    // Sum sales per category
    orders.forEach((o) => {
      o.items.forEach((item) => {
        const prod = products.find((p) => p.id === item.id);
        const cat = prod ? prod.category : 'Electronics';
        catSales[cat] = (catSales[cat] || 0) + (item.price * item.quantity);
      });
    });

    const maxSale = Math.max(...Object.values(catSales), 100);

    categoryBarsContainer.innerHTML = categories.map((cat) => {
      const val = catSales[cat] || 0;
      const pct = Math.min(100, Math.round((val / maxSale) * 100));
      return `
        <div class="cat-bar-item">
          <div class="cat-bar-header">
            <span>${cat}</span>
            <strong>$${val.toFixed(2)}</strong>
          </div>
          <div class="cat-bar-track">
            <div class="cat-bar-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderOverviewOrders() {
    const recent = orders.slice(0, 5);
    if (recent.length === 0) {
      overviewOrdersTableBody.innerHTML = `
        <tr><td colspan="7" style="text-align:center; padding:2rem; color:var(--text-muted);">No orders placed yet. Test checkout on the storefront!</td></tr>
      `;
      return;
    }

    overviewOrdersTableBody.innerHTML = recent.map((o) => `
      <tr>
        <td><strong>#${o.id}</strong></td>
        <td>
          <strong>${o.customer.name}</strong>
          <div style="font-size:0.75rem; color:var(--text-muted);">${o.customer.email}</div>
        </td>
        <td>${new Date(o.createdAt).toLocaleDateString()}</td>
        <td>${o.items.length} item${o.items.length === 1 ? '' : 's'}</td>
        <td><strong>$${o.total.toFixed(2)}</strong></td>
        <td>
          <span class="status-pill status-${o.status.toLowerCase().replace(/ /g, '_')}">${o.status}</span>
        </td>
        <td>
          <button class="table-action-btn" onclick="window.adminApp.inspectOrder('${o.id}')">Inspect</button>
        </td>
      </tr>
    `).join('');
  }

  // ==========================================================================
  // Orders Management View
  // ==========================================================================
  function renderFullOrders() {
    let filtered = orders.filter((o) => {
      const matchesFilter = orderFilter === 'all' || o.status.toLowerCase() === orderFilter.toLowerCase();
      const q = orderSearchQuery.toLowerCase().trim();
      const matchesSearch = !q ||
        o.id.toLowerCase().includes(q) ||
        o.customer.name.toLowerCase().includes(q) ||
        o.customer.email.toLowerCase().includes(q) ||
        o.customer.city.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });

    if (filtered.length === 0) {
      fullOrdersTableBody.innerHTML = `
        <tr><td colspan="8" style="text-align:center; padding:3rem; color:var(--text-muted);">
          No orders found matching current filter or search criteria.
        </td></tr>
      `;
      return;
    }

    fullOrdersTableBody.innerHTML = filtered.map((o) => `
      <tr>
        <td>
          <span style="font-family:monospace; font-weight:800; font-size:0.95rem; color:var(--primary);">#${o.id}</span>
          <div style="font-size:0.72rem; color:var(--text-subtle);">${o.trackingNumber || 'Standard Carrier'}</div>
        </td>
        <td>
          <strong>${o.customer.name}</strong>
          <div style="font-size:0.75rem; color:var(--text-muted);">${o.customer.email} &bull; ${o.customer.city}</div>
        </td>
        <td>${new Date(o.createdAt).toLocaleDateString()}</td>
        <td>
          <div style="display:flex; align-items:center; gap:0.35rem;">
            ${o.items.slice(0, 3).map((item) => `<img src="${item.image}" alt="" style="width:28px; height:28px; border-radius:4px; object-fit:cover;">`).join('')}
            ${o.items.length > 3 ? `<span style="font-size:0.75rem; color:var(--text-muted);">+${o.items.length - 3}</span>` : ''}
          </div>
        </td>
        <td><strong>$${o.total.toFixed(2)}</strong></td>
        <td><small style="color:var(--text-muted);">${o.paymentMethod || 'Credit Card'}</small></td>
        <td>
          <select class="status-dropdown-select" onchange="window.adminApp.changeOrderStatus('${o.id}', this.value)">
            <option value="Confirmed" ${o.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
            <option value="Processing" ${o.status === 'Processing' ? 'selected' : ''}>Processing</option>
            <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
            <option value="Out for Delivery" ${o.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
            <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
          </select>
        </td>
        <td>
          <div class="action-btn-group">
            <button class="table-action-btn" title="View Full Receipt" onclick="window.adminApp.inspectOrder('${o.id}')">View</button>
            <button class="table-action-btn danger" title="Delete Order" onclick="window.adminApp.deleteOrder('${o.id}')">✕</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  function changeOrderStatus(orderId, newStatus) {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;

    order.status = newStatus;
    saveOrders();
    renderKPIs();
    renderOverviewOrders();
    renderFullOrders();
    showToast(`Order #${orderId} marked as ${newStatus}! Live tracking updated.`, 'success');
  }

  function deleteOrder(orderId) {
    if (!confirm(`Are you sure you want to delete order #${orderId}?`)) return;
    orders = orders.filter((o) => o.id !== orderId);
    saveOrders();
    renderAll();
    showToast(`Order #${orderId} deleted.`, 'info');
  }

  function inspectOrder(orderId) {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;

    currentInspectedOrderId = orderId;
    invoiceOrderTitle.textContent = `#${order.id}`;

    invoiceBody.innerHTML = `
      <div style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:var(--radius-md); padding:1rem; margin-bottom:1.25rem;">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; font-size:0.85rem;">
          <div>
            <span class="text-muted" style="font-size:0.75rem; text-transform:uppercase; font-weight:700;">Customer Details</span>
            <div><strong>${order.customer.name}</strong></div>
            <div style="color:var(--text-muted);">${order.customer.email}</div>
          </div>
          <div>
            <span class="text-muted" style="font-size:0.75rem; text-transform:uppercase; font-weight:700;">Shipping Address</span>
            <div>${order.customer.address}</div>
            <div>${order.customer.city}, ${order.customer.postal}</div>
          </div>
        </div>
        <div style="margin-top:0.75rem; padding-top:0.75rem; border-top:1px dashed var(--border); display:flex; justify-content:space-between; font-size:0.85rem;">
          <div>Status: <span class="status-pill status-${order.status.toLowerCase().replace(/ /g, '_')}">${order.status}</span></div>
          <div>Carrier: <strong>${order.trackingNumber || 'Express Carrier'}</strong></div>
        </div>
      </div>

      <h4 style="font-size:0.95rem; margin-bottom:0.75rem;">Line Items</h4>
      <div style="display:flex; flex-direction:column; gap:0.6rem; margin-bottom:1.25rem;">
        ${order.items.map((item) => `
          <div style="display:flex; align-items:center; justify-content:space-between; padding:0.6rem 0; border-bottom:1px solid var(--border);">
            <div style="display:flex; align-items:center; gap:0.75rem;">
              <img src="${item.image}" alt="" style="width:36px; height:36px; border-radius:6px; object-fit:cover;">
              <div>
                <strong style="font-size:0.88rem;">${item.name}</strong>
                <div style="font-size:0.75rem; color:var(--text-muted);">$${item.price.toFixed(2)} × ${item.quantity}</div>
              </div>
            </div>
            <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
          </div>
        `).join('')}
      </div>

      <div style="background:var(--bg-subtle); padding:0.9rem; border-radius:var(--radius-md); font-size:0.88rem; display:flex; flex-direction:column; gap:0.4rem;">
        <div style="display:flex; justify-content:space-between; color:var(--text-muted);">
          <span>Subtotal:</span>
          <span>$${(order.subtotal || order.total).toFixed(2)}</span>
        </div>
        ${order.discount ? `
        <div style="display:flex; justify-content:space-between; color:var(--success);">
          <span>Discount:</span>
          <span>-$${order.discount.toFixed(2)}</span>
        </div>` : ''}
        <div style="display:flex; justify-content:space-between; color:var(--text-muted);">
          <span>Shipping:</span>
          <span>${order.shippingFee === 0 ? 'Free' : `$${order.shippingFee.toFixed(2)}`}</span>
        </div>
        <div style="display:flex; justify-content:space-between; font-weight:800; font-size:1.1rem; border-top:1px dashed var(--border); padding-top:0.4rem;">
          <span>Total Amount:</span>
          <span>$${order.total.toFixed(2)}</span>
        </div>
      </div>
    `;

    orderDetailModal.classList.add('is-open');
  }

  function closeOrderModal() {
    orderDetailModal.classList.remove('is-open');
  }

  // ==========================================================================
  // Products Inventory Management View
  // ==========================================================================
  function renderFullProducts() {
    let filtered = products.filter((p) => {
      const matchesCat = productFilter === 'all' || p.category.toLowerCase() === productFilter.toLowerCase();
      const q = productSearchQuery.toLowerCase().trim();
      const matchesSearch = !q || p.name.toLowerCase().includes(q) || (p.tags && p.tags.some(t => t.toLowerCase().includes(q)));
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      fullProductsTableBody.innerHTML = `
        <tr><td colspan="6" style="text-align:center; padding:3rem; color:var(--text-muted);">
          No products found matching "${productSearchQuery}".
        </td></tr>
      `;
      return;
    }

    fullProductsTableBody.innerHTML = filtered.map((p) => {
      let stockClass = 'status-instock';
      let stockLabel = 'In Stock';
      if (p.stock <= 0) {
        stockClass = 'status-outstock';
        stockLabel = 'Out of Stock';
      } else if (p.stock <= 5) {
        stockClass = 'status-lowstock';
        stockLabel = `Low (${p.stock} left)`;
      }

      return `
        <tr>
          <td>
            <div class="table-prod-cell">
              <img src="${p.image}" alt="" class="table-prod-img">
              <div>
                <strong>${p.name}</strong>
                ${p.tags && p.tags.length > 0 ? `<div style="font-size:0.72rem; color:var(--primary);">${p.tags[0]}</div>` : ''}
              </div>
            </div>
          </td>
          <td>${p.category}</td>
          <td><strong>$${p.price.toFixed(2)}</strong></td>
          <td>
            <div style="display:flex; align-items:center; gap:0.5rem;">
              <button class="stock-stepper-btn" onclick="window.adminApp.adjustStock('${p.id}', -1)">−</button>
              <strong style="min-width:24px; text-align:center;">${p.stock}</strong>
              <button class="stock-stepper-btn" onclick="window.adminApp.adjustStock('${p.id}', 5)">+5</button>
            </div>
          </td>
          <td>
            <span class="status-pill ${stockClass}">${stockLabel}</span>
          </td>
          <td>
            <div class="action-btn-group">
              <button class="table-action-btn" onclick="window.adminApp.openEditProduct('${p.id}')">Edit</button>
              <button class="table-action-btn danger" onclick="window.adminApp.deleteProduct('${p.id}')">Delete</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function adjustStock(productId, amount) {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;

    prod.stock = Math.max(0, prod.stock + amount);
    saveProducts();
    renderKPIs();
    renderFullProducts();
    showToast(`Updated stock for "${prod.name}" to ${prod.stock}.`, 'success');
  }

  function deleteProduct(productId) {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    if (!confirm(`Remove "${prod.name}" permanently from store catalog?`)) return;

    products = products.filter((p) => p.id !== productId);
    saveProducts();
    renderAll();
    showToast(`"${prod.name}" deleted from catalog.`, 'info');
  }

  function openAddProduct() {
    modalProductTitle.textContent = 'Add New Product';
    productForm.reset();
    formProductId.value = '';
    formProdImage.value = 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80';
    updateImagePreview(formProdImage.value);
    productModal.classList.add('is-open');
  }

  function openEditProduct(productId) {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;

    modalProductTitle.textContent = 'Edit Product';
    formProductId.value = prod.id;
    formProdName.value = prod.name;
    formProdCategory.value = prod.category;
    formProdPrice.value = prod.price;
    formProdStock.value = prod.stock;
    formProdTag.value = (prod.tags && prod.tags[0]) || '';
    formProdImage.value = prod.image;
    formProdDesc.value = prod.description || '';
    updateImagePreview(prod.image);

    productModal.classList.add('is-open');
  }

  function closeProductModal() {
    productModal.classList.remove('is-open');
  }

  function updateImagePreview(url) {
    if (url && url.startsWith('http')) {
      formImgPreview.src = url;
      formImgPreview.style.display = 'block';
      imgPreviewText.style.display = 'none';
    } else {
      formImgPreview.style.display = 'none';
      imgPreviewText.style.display = 'block';
    }
  }

  function handleProductFormSubmit(e) {
    e.preventDefault();

    const id = formProductId.value;
    const name = formProdName.value.trim();
    const category = formProdCategory.value;
    const price = parseFloat(formProdPrice.value);
    const stock = parseInt(formProdStock.value, 10);
    const tag = formProdTag.value.trim();
    const image = formProdImage.value.trim();
    const description = formProdDesc.value.trim();

    if (id) {
      // Edit
      const prod = products.find((p) => p.id === id);
      if (prod) {
        prod.name = name;
        prod.category = category;
        prod.price = price;
        prod.stock = stock;
        prod.tags = tag ? [tag] : [];
        prod.image = image;
        prod.description = description;
      }
      showToast(`Product "${name}" updated successfully!`, 'success');
    } else {
      // Add
      const newProd = {
        id: `prod-${Date.now()}`,
        name,
        category,
        price,
        stock,
        tags: tag ? [tag] : ['New Arrival'],
        image,
        description,
        rating: 5.0,
        reviewsCount: 1,
        featured: false
      };
      products.unshift(newProd);
      showToast(`Added "${name}" to store catalog!`, 'success');
    }

    saveProducts();
    renderAll();
    closeProductModal();
  }

  // ==========================================================================
  // Analytics View
  // ==========================================================================
  function renderAnalytics() {
    // Payment Breakdown
    const payCounts = {};
    orders.forEach((o) => {
      const pm = o.paymentMethod || 'Credit Card';
      payCounts[pm] = (payCounts[pm] || 0) + 1;
    });

    paymentBreakdownList.innerHTML = Object.entries(payCounts).map(([method, count]) => {
      const pct = Math.round((count / Math.max(1, orders.length)) * 100);
      return `
        <div class="stat-item">
          <div>
            <strong>${method}</strong>
            <div style="font-size:0.75rem; color:var(--text-muted);">${count} transactions</div>
          </div>
          <strong style="color:var(--primary); font-size:1.1rem;">${pct}%</strong>
        </div>
      `;
    }).join('') || '<p style="color:var(--text-muted)">No order data available yet.</p>';

    // Top Selling Products
    const prodSales = {};
    orders.forEach((o) => {
      o.items.forEach((item) => {
        prodSales[item.name] = (prodSales[item.name] || 0) + item.quantity;
      });
    });

    topProductsList.innerHTML = Object.entries(prodSales)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, qty]) => `
        <div class="stat-item">
          <strong>${name}</strong>
          <span class="status-pill status-instock">${qty} units sold</span>
        </div>
      `).join('') || '<p style="color:var(--text-muted)">Place orders to see top-selling leaderboard.</p>';
  }

  // ==========================================================================
  // Toast Alert
  // ==========================================================================
  function showToast(msg, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = msg;

    adminToastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // ==========================================================================
  // Tab Switching
  // ==========================================================================
  function switchTab(tabKey) {
    activeTab = tabKey;
    navItems.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabKey);
    });

    const titles = {
      overview: 'Dashboard Overview',
      orders: 'Orders & Fulfillment',
      products: 'Product Inventory',
      analytics: 'Sales Analytics'
    };
    pageTitle.textContent = titles[tabKey] || 'Merchant Center';

    tabPanels.forEach((panel) => {
      const panelKey = panel.id.replace('panel', '').toLowerCase();
      panel.classList.toggle('active', panelKey === tabKey);
    });

    renderAll();
  }

  // ==========================================================================
  // Event Listeners
  // ==========================================================================
  function attachEventListeners() {
    // Navigation Tabs
    navItems.forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Overview buttons
    viewAllOrdersBtn.addEventListener('click', () => switchTab('orders'));
    qaAddProduct.addEventListener('click', openAddProduct);
    qaViewOrders.addEventListener('click', () => switchTab('orders'));

    // Header buttons
    headerAddProductBtn.addEventListener('click', openAddProduct);
    openAddProdBtn.addEventListener('click', openAddProduct);

    // Orders Filter Pills
    orderFilterPills.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      orderFilterPills.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      orderFilter = pill.dataset.status;
      renderFullOrders();
    });

    orderSearchInput.addEventListener('input', (e) => {
      orderSearchQuery = e.target.value;
      renderFullOrders();
    });

    // Product Category & Search
    prodCategoryFilter.addEventListener('change', (e) => {
      productFilter = e.target.value;
      renderFullProducts();
    });

    productSearchInput.addEventListener('input', (e) => {
      productSearchQuery = e.target.value;
      renderFullProducts();
    });

    // Product Modal
    closeProductModalBtn.addEventListener('click', closeProductModal);
    cancelProductBtn.addEventListener('click', closeProductModal);
    productForm.addEventListener('submit', handleProductFormSubmit);
    formProdImage.addEventListener('input', (e) => updateImagePreview(e.target.value));

    // Order Details Modal
    closeOrderModalBtn.addEventListener('click', closeOrderModal);
    closeOrderModalBtn2.addEventListener('click', closeOrderModal);
    openLiveTrackBtn.addEventListener('click', () => {
      if (currentInspectedOrderId) {
        window.location.href = `index.html#track-${currentInspectedOrderId}`;
      } else {
        window.location.href = 'index.html';
      }
    });
  }

  // Expose global methods for inline HTML onclick calls
  window.adminApp = {
    changeOrderStatus,
    deleteOrder,
    inspectOrder,
    adjustStock,
    openEditProduct,
    deleteProduct
  };

  // Launch on start
  init();
})();
