# ShopNova — Minimum Viable Product (MVP) E-Commerce Platform

A complete, modern e-commerce web application featuring product listings, live search, customer authentication, shopping cart, multi-step checkout, realistic payment processing, real-time order tracking, and a **dedicated, full-featured Merchant Admin Dashboard**.

---

## 📁 Project Architecture & Files

The project is located in:
📁 **`C:\Users\manoj\Documents\Antigravity Projects Folder\ecommerce\`**

- **[index.html](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/ecommerce/index.html)**: **Customer Storefront** — Hero banner, product catalog, search & category filters, quick view modals, cart drawer, checkout modal with payment simulation, order confirmation, and live 5-step delivery tracking stepper.
- **[admin.html](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/ecommerce/admin.html)**: **Dedicated Merchant Admin Center** — Full-page executive dashboard with 4 tabs: Dashboard Overview (KPIs), Orders & Fulfillment, Product Inventory (with Add/Edit modals), and Sales Analytics.
- **[style.css](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/ecommerce/style.css)**: Modern responsive CSS for the customer storefront, cart drawer, modals, and tracking timeline.
- **[admin.css](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/ecommerce/admin.css)**: SaaS merchant center styling, sidebar navigation, responsive data tables, KPI metric cards, and badge statuses.
- **[products.js](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/ecommerce/products.js)**: Pre-seeded catalog items with photography, categories, pricing, stock levels, and promo codes (`WELCOME20`, `SAVE10`, `FREESHIP`).
- **[app.js](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/ecommerce/app.js)**: Customer store logic, shopping cart engine, checkout validation, payment simulation, and real-time storage event listeners.
- **[admin.js](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/ecommerce/admin.js)**: Merchant dashboard engine, live order status updates, inventory restock adjustments, product catalog CRUD, and cross-tab sync.

---

## ⚙️ Merchant Admin Portal Features (`admin.html`)

### 1. 📊 Dashboard Overview
- **Executive KPIs**: Real-time Gross Revenue ($ with trend %), Total Orders count, Active Products count, and Low Stock inventory alerts.
- **Category Sales Distribution**: Visual progress bars showing revenue breakdown across Audio, Electronics, Accessories, Home & Office, and Footwear.
- **Recent Orders Quick View**: Top recent orders with instant fulfillment status badges.

### 2. 📦 Orders & Fulfillment Management
- **Status Filter Tabs**: Filter by *All Orders*, *Confirmed*, *Processing*, *Shipped*, or *Delivered*.
- **Search**: Search orders by Customer Name, Email, City, or Order ID (`#ORD-XXXXX`).
- **Live Status Dropdown**: Change an order's status to *Confirmed*, *Processing*, *Shipped*, *Out for Delivery*, or *Delivered*.
  - **Instant Storefront Sync**: Changing status here immediately updates the customer's live tracking stepper without refreshing!
- **Inspect Order / Invoice Modal**: View full line-item receipt, customer shipping address, payment method, carrier tracking code, and an instant link to open the customer-facing tracking stepper.

### 3. 🏷️ Product Inventory Management
- **Add New Product Modal**: Live image URL previewer, title, category, price, initial stock, tag, and description.
- **Quick Stock Stepper**: `−` and `+5` buttons in the table for instant inventory restock without opening modals.
- **Stock Status Badges**: Automatically displays *In Stock* (green), *Low Stock* (yellow), or *Out of Stock* (red).
- **Edit & Delete**: Full edit modal or delete with confirmation.

### 4. 📈 Sales Analytics
- **Payment Method Distribution**: Percentage breakdown of Credit Card, PayPal, and Cash on Delivery.
- **Top-Selling Leaderboard**: Ranked by total units sold across all placed orders.

---

## 🧪 How to Test End-to-End

1. **Open Storefront**: Double-click **[index.html](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/ecommerce/index.html)**.
2. **Place an Order**:
   - Add an item to your cart and apply coupon `WELCOME20`.
   - Click **Proceed to Checkout**, fill in your details, and place the order.
   - Note down your generated Order ID (e.g. `#ORD-84920`).
3. **Open Admin Portal**:
   - Click **⚙️ Admin Portal** in the top bar (or double-click **[admin.html](file:///c:/Users/manoj/Documents/Antigravity%20Projects%20Folder/ecommerce/admin.html)**).
   - See the revenue and order count increase automatically in real time!
4. **Update Fulfillment**:
   - In the **Orders & Fulfillment** tab, find your order and change its status from **Confirmed** to **Shipped**.
   - Click **Inspect** &rarr; **Open Live Tracking Stepper** &rarr; watch the customer's timeline update live to the "In Transit" milestone!
