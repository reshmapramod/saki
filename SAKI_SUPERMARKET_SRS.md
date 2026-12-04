# Software Requirements Specification (SRS)
## SAKI SUPERMARKET — Full-Stack E-Commerce Web Application

**Document Version:** 1.0  
**Status:** Foundation Baseline for Development  
**Prepared By:** Senior Software Architect  
**Technology Stack:** React.js, JavaScript, Tailwind CSS | Node.js, Express.js | MySQL | REST API | JWT & bcrypt  

---

## Table of Contents

1. [Project Introduction](#1-project-introduction)
2. [Project Objectives](#2-project-objectives)
3. [Business Requirements](#3-business-requirements)
4. [Functional Requirements](#4-functional-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
6. [Customer Modules](#6-customer-modules)
7. [Admin Modules](#7-admin-modules)
8. [Website Page Structure](#8-website-page-structure)
9. [User Workflows](#9-user-workflows)
10. [System Architecture](#10-system-architecture)
11. [Database Requirements](#11-database-requirements)
12. [API Requirements](#12-api-requirements)
13. [Security Requirements](#13-security-requirements)
14. [Testing Requirements](#14-testing-requirements)
15. [Deployment Requirements](#15-deployment-requirements)

---

## 1. Project Introduction

### 1.1 Purpose of This Document
This Software Requirements Specification (SRS) is the master blueprint for building **SAKI SUPERMARKET**, an online supermarket website. It explains **what** the system must do, **how** customers and store administrators will use it, and **how** the technical pieces fit together—written in clear, simple language so both business stakeholders and developers share the exact same understanding before writing any code.

### 1.2 Product Overview
**SAKI SUPERMARKET** is a full-stack e-commerce web application focused on **packaged groceries and everyday household essentials**. Unlike fresh-produce markets that sell loose fruits and vegetables by fluctuating weight, SAKI SUPERMARKET specializes in standardized, packaged items such as:
- **Staples & Cooking Essentials:** Rice, dhals (lentils), flour (atta), cooking oils, ghee, salt, sugar, spices, and masalas.
- **Snacks & Confectionery:** Biscuits, cookies, chocolates, namkeen, chips, instant noodles, and ready-to-eat mixes.
- **Beverages:** Tea, coffee, health drinks, juices, and bottled soft drinks.
- **Personal Care:** Soaps, shampoos, conditioners, toothpaste, creams, and hygiene products.
- **Household & Cleaning:** Detergents, dishwash liquids, floor cleaners, tissues, and daily-use home supplies.

### 1.3 Target Users
| User Type | Who They Are | What They Need |
| :--- | :--- | :--- |
| **Guest Visitor** | Anyone browsing the website without logging in | Explore products, search items, compare prices, and add items to a temporary cart |
| **Registered Customer** | Shoppers with a SAKI SUPERMARKET account | Save delivery addresses, check out, pay online or via Cash on Delivery, track orders, and write reviews |
| **Store Administrator** | Store owner or authorized staff | Manage products, update stock, process customer orders, create discount coupons, and view sales reports |

### 1.4 Scope Boundaries
- **In Scope (Version 1.0):** Responsive customer storefront (desktop & mobile), dedicated admin management panel, REST API backend, MySQL relational database, online payment + Cash on Delivery support, email notifications, automated testing, and cloud deployment.
- **Out of Scope (Version 1.0):** Native iOS/Android apps, loose fresh fruits/vegetables with variable weighing scales, multi-vendor third-party sellers, live GPS delivery driver tracking, and loyalty/reward point wallets (these can be added in future versions).

---

## 2. Project Objectives

1. **Create a 24/7 Digital Storefront:** Allow customers to order monthly groceries and daily essentials anytime from their phone or computer.
2. **Make Packaged Grocery Shopping Fast:** Organize products cleanly by supermarket aisles (categories, brands, pack sizes, and deals) so customers find what they need in seconds.
3. **Eliminate Manual Order Errors:** Automatically calculate item discounts, coupon savings, delivery fees, and order totals on the server.
4. **Maintain Accurate Real-Time Inventory:** Track exact unit counts per packaged product so two customers cannot buy the last remaining unit at the same time.
5. **Empower Store Staff with a Central Admin Panel:** Give admins one simple dashboard to add products, restock shelves, update order statuses, and monitor revenue.
6. **Build a Secure, Maintainable Foundation:** Separate frontend, backend, and database cleanly so future features (like mobile apps or loyalty points) can plug into the same API.

---

## 3. Business Requirements

These are the core business rules that govern how SAKI SUPERMARKET operates:

| Rule ID | Business Area | Rule Description (Plain Language) |
| :--- | :--- | :--- |
| **BR-01** | **Catalog Focus** | Every product represents a **packaged item** with a fixed pack size or weight (e.g., `500g`, `1kg`, `200ml`, `Pack of 4`) and a unique SKU (Stock Keeping Unit) code. |
| **BR-02** | **Currency & Tax** | All prices are displayed in **INR (₹)** (or configured store currency) and are **inclusive of applicable taxes (MRP)** so customers see the final price upfront with no surprise tax at checkout. |
| **BR-03** | **Product Discounts** | A product has a regular price (`MRP`) and an optional selling/discount price. If a discount price exists, it must be strictly lower than the regular price, and customers are charged the discount price. |
| **BR-04** | **Delivery Charges** | A flat delivery fee (e.g., ₹40) applies to small orders, while orders reaching or exceeding a minimum threshold (e.g., ₹499 after item discounts) qualify for **Free Delivery**. |
| **BR-05** | **Order Quantity Caps** | To prevent bulk hoarding or stock errors, a customer can order up to the lesser of: **(a)** available stock or **(b)** a per-item maximum limit (e.g., 10 units per order). |
| **BR-06** | **Coupons & Offers** | Customers can apply **one coupon code per order**. Coupons are validated for active status, expiry date, minimum cart value, and usage limit. Discounts apply to the product subtotal, not the delivery charge. |
| **BR-07** | **Order Status Flow** | Orders follow a strict one-way path: `Pending` → `Confirmed` → `Processing` → `Packed` → `Out for Delivery` → `Delivered`. |
| **BR-08** | **Cancellation Policy** | Customers can self-cancel an order **only before it is Packed** (`Pending`, `Confirmed`, or `Processing`). Once packed, cancellation requires contacting store support. Cancelled orders automatically return reserved stock back to inventory. |
| **BR-09** | **Payment Rules** | Customers can choose **Cash on Delivery (COD)** or **Online Payment** (e.g., Razorpay / Stripe). Online orders are marked `Paid` only after the backend cryptographically verifies the payment. COD orders remain `Pending` until delivered. |
| **BR-10** | **Data Preservation** | If an admin deletes a product that already appears in past customer orders, the system **archives (soft-deletes)** it instead of erasing it, preserving historical receipts and order records. |

---

## 4. Functional Requirements

Functional requirements describe the specific features the software must perform.

### 4.1 User Accounts & Authentication (`FR-AUTH`)
- **FR-AUTH-01:** New users can register using full name, email address, phone number, and password. Duplicate email registrations are blocked.
- **FR-AUTH-02:** Passwords must follow minimum strength rules (e.g., at least 8 characters with letters and numbers) and are hashed using `bcrypt` before saving.
- **FR-AUTH-03:** Registered users can log in with email and password to receive a signed **JWT (JSON Web Token)**.
- **FR-AUTH-04:** Users can request a password reset link via email (valid for a limited time, e.g., 30 minutes, single-use) and set a new password.
- **FR-AUTH-05:** Logged-in customers can view/update their profile details, change their password, and manage multiple delivery addresses (add, edit, delete, set default).
- **FR-AUTH-06:** Administrators log in via a separate admin authentication flow; regular customer tokens are strictly rejected on admin features.

### 4.2 Product Discovery & Catalog (`FR-CAT`)
- **FR-CAT-01:** Customers can browse products organized into categories (e.g., Rice & Dhals, Biscuits & Snacks, Beverages, Personal Care, Household).
- **FR-CAT-02:** Customers can search products by name, brand, or keywords.
- **FR-CAT-03:** Customers can filter products by category, brand, price range, and availability, and sort by Price (Low to High / High to Low), Popularity, and Newest.
- **FR-CAT-04:** Product detail pages display product images, brand, pack size, description, MRP, discount price, percentage saved, stock status badge (`In Stock`, `Only Few Left`, `Out of Stock`), and related products.
- **FR-CAT-05:** Out-of-stock or inactive/archived products cannot be added to the cart.

### 4.3 Shopping Cart & Coupons (`FR-CART`)
- **FR-CART-01:** Guests can add, update, and remove items in a browser-stored cart (`localStorage`).
- **FR-CART-02:** Logged-in customers have their cart saved in MySQL so it stays synced across devices and refreshes.
- **FR-CART-03:** When a guest logs in, items in their browser cart automatically merge with their saved account cart without exceeding stock limits.
- **FR-CART-04:** Customers can enter a promo/coupon code in the cart or checkout to preview the discount, or remove it.
- **FR-CART-05:** The cart warns the customer if an item's price changed or stock dropped since they added it.

### 4.4 Checkout, Payments & Orders (`FR-ORD`)
- **FR-ORD-01:** Checkout requires login, a selected or newly entered delivery address, and a chosen payment method (COD or Online Payment).
- **FR-ORD-02:** Customers can also click **Buy Now** on a product page to jump straight to checkout for that single item.
- **FR-ORD-03:** Before saving an order, the backend recalculates all prices, discounts, coupons, and delivery fees from the database—never trusting totals sent by the browser.
- **FR-ORD-04:** On successful order placement, stock is deducted atomically, the cart is cleared, a unique order number (e.g., `SAKI-YYYYMMDD-0001`) is generated, and a confirmation screen/email is provided.
- **FR-ORD-05:** Customers can view all past and active orders, inspect itemized details, follow a visual status timeline, and cancel eligible orders.

### 4.5 Product Reviews & Newsletter (`FR-REV`)
- **FR-REV-01:** Customers who have received a product (`Delivered`) can submit one star rating (1–5) and written review for that product.
- **FR-REV-02:** Product pages display the average rating and customer reviews. Admins can hide inappropriate reviews.
- **FR-REV-03:** Visitors can subscribe to store offers via a footer newsletter signup box (duplicate emails handled gracefully).

### 4.6 Store Administration (`FR-ADM`)
- **FR-ADM-01:** Dashboard displays key metrics: total revenue, total orders, pending orders, registered customers, active products, low-stock alerts, and recent orders.
- **FR-ADM-02:** Admins can create, edit, upload images for, toggle active/featured status, and archive/delete products, categories, and brands.
- **FR-ADM-03:** Admins can view low-stock/out-of-stock reports and quickly update product stock quantities.
- **FR-ADM-04:** Admins can view, filter, and advance order statuses (recording who changed the status and when) and handle cancellations/refunds.
- **FR-ADM-05:** Admins can view customer lists and individual customer order histories.
- **FR-ADM-06:** Admins can create, edit, enable/disable, and track coupon usage.

---

## 5. Non-Functional Requirements

Non-functional requirements define **how well** the system performs rather than **what** it does.

| Category | Requirement (Simple Language) | Target Standard |
| :--- | :--- | :--- |
| **Performance** | Pages and search results must feel snappy so shoppers don't abandon their carts. | Product/search API responses under **500 ms**; initial page usable within **3 seconds** on 4G. |
| **Responsiveness** | Customers shop mostly on phones, while admins often use laptops/desktops. | Clean, mobile-first layout verified at **360px** (mobile), **768px** (tablet), **1024px**, and **1440px** (desktop). |
| **Reliability & Data Integrity** | Orders and stock counts must never get out of sync, even if a server error occurs mid-checkout. | Use MySQL **ACID transactions** with row-level locking during order creation; automated daily database backups. |
| **Usability** | Anyone familiar with basic online shopping should use the site without instructions. | Clear labels, loading spinners, helpful error messages, empty-state illustrations, and high-contrast buttons. |
| **Accessibility** | Usable by people relying on keyboards or screen readers. | Proper `<label>` tags on inputs, meaningful `alt` text on product images, keyboard tab navigation, readable contrast. |
| **Maintainability** | Future developers should be able to find and fix bugs quickly. | Modular React components, layered Express architecture (Routes → Controllers → Services → Models), consistent naming, and clear README docs. |
| **Browser Compatibility** | Must work reliably across common browsers without layout breakage. | Latest two major versions of Chrome, Edge, Firefox, and Safari (desktop & mobile). |

---

## 6. Customer Modules

To keep development organized, the customer-facing application is divided into six clear modules:

1. **Authentication & Account Module**
   - Handles Sign Up, Login, Logout, Forgot/Reset Password, Profile Editing, and Saved Delivery Addresses.
2. **Storefront & Catalog Module**
   - Powers the Homepage (hero banners, category grid, Featured Products, Best Sellers, Deals/Discounts, New Arrivals), Shop listing with multi-filters, live/keyword Search, and the Product Detail view.
3. **Shopping Cart Module**
   - Manages item additions, quantity `+`/`-` updates, item removal, stock limit checks, guest `localStorage` persistence, login cart-merging, and coupon validation.
4. **Checkout & Payment Module**
   - Handles address selection/creation, delivery fee calculation, order summary review, Cash on Delivery confirmation, and online payment checkout + backend verification.
5. **Order Management & Tracking Module**
   - Provides the "My Orders" list, detailed digital receipt view, step-by-step delivery timeline, one-click "Buy Again" (reorder), and eligible order cancellation.
6. **Reviews & Engagement Module**
   - Lets verified buyers rate/review delivered items and lets visitors subscribe to promotional newsletters.

---

## 7. Admin Modules

The Admin Panel is a protected workspace for store staff, divided into seven modules:

1. **Admin Access & Security Module**
   - Separate admin login screen, strict admin role verification on every API call, and session handling.
2. **Dashboard & Sales Analytics Module**
   - Displays summary KPI cards (Revenue, Orders Today, Pending Orders, Total Customers), sales trend charts (daily/monthly), top-selling items, and low-stock warning widgets.
3. **Category & Brand Management Module**
   - Add/edit/reorder supermarket categories (with category thumbnails) and product brands; prevents deleting categories that still contain active products.
4. **Product Management Module**
   - Full CRUD operations for packaged goods: name, SKU, category, brand, pack size/unit, description, MRP, discount price, stock quantity, low-stock threshold, image uploads, and `Active` / `Featured` flags.
5. **Inventory Control Module**
   - Dedicated view showing `Out of Stock` and `Low Stock` products with quick inline restock input so staff can replenish shelves fast.
6. **Order & Fulfillment Module**
   - Searchable, filterable table of all customer orders (by status, date, payment method, order ID). Admins view item lists, shipping address, payment verification status, and advance orders through `Confirmed` → `Processing` → `Packed` → `Out for Delivery` → `Delivered` (or `Cancelled`).
7. **Customer & Coupon Management Module**
   - Read-only customer directory with order counts and total spend; plus a Coupon Builder to launch promo codes (e.g., `SAKI10` for 10% off above ₹500) with expiry dates and usage caps.

---

## 8. Website Page Structure

### 8.1 Customer Storefront Pages (`/`)
| Page | URL Route | Purpose & Key Elements |
| :--- | :--- | :--- |
| **Home** | `/` | Header with search & cart badge, hero banner, "Shop by Category" grid, Best Sellers, Discount Deals, New Arrivals, Newsletter, Footer. |
| **Shop / Category** | `/shop` & `/category/:slug` | Left filter sidebar (category, brand, price range), sort dropdown, paginated product grid. |
| **Search Results** | `/search?q=...` | Matching products for search query with filter/sort options and "no results" suggestions. |
| **Product Details** | `/product/:slug` | Product gallery, title, brand, pack size, pricing & % off, stock status, quantity selector, Add to Cart / Buy Now, description, reviews, related items. |
| **Shopping Cart** | `/cart` | Item list with quantity controls, coupon input box, price breakdown (subtotal, discount, delivery), Proceed to Checkout button. |
| **Checkout** | `/checkout` | Protected route. Address selector/form, order summary, payment method choice (COD / Online), Place Order button. |
| **Order Confirmation** | `/order-success/:orderNumber` | Thank-you screen with order number, summary, expected next steps, and link to track order. |
| **Auth Pages** | `/login`, `/register`, `/forgot-password`, `/reset-password/:token` | Clean forms for signing in, creating an account, or recovering password. |
| **Customer Account** | `/account`, `/account/addresses`, `/account/orders`, `/account/orders/:id` | Profile & password settings, address book, order history list, and detailed order tracking timeline + cancel option. |
| **Info / Policy Pages** | `/about`, `/contact`, `/faq`, `/privacy-policy`, `/terms` | Store details, customer support contact, delivery & refund policies. |

### 8.2 Admin Panel Pages (`/admin`)
| Page | URL Route | Purpose & Key Elements |
| :--- | :--- | :--- |
| **Admin Login** | `/admin/login` | Dedicated sign-in screen for store administrators. |
| **Dashboard** | `/admin` | KPI summary cards, revenue chart, recent orders table, low-stock alerts. |
| **Products** | `/admin/products`, `/admin/products/new`, `/admin/products/:id/edit` | Product table with search/filter, stock badges, and create/edit product form with image upload. |
| **Categories & Brands** | `/admin/categories`, `/admin/brands` | Manage store aisles and brands. |
| **Inventory** | `/admin/inventory` | Filtered view of low-stock and out-of-stock SKUs with rapid stock update controls. |
| **Orders** | `/admin/orders`, `/admin/orders/:id` | All orders table, status filters, order detail view with status updater and timeline log. |
| **Customers** | `/admin/customers`, `/admin/customers/:id` | Customer list and individual profile + past order history. |
| **Coupons** | `/admin/coupons` | Create, edit, and toggle promotional coupon codes. |

---

## 9. User Workflows

### 9.1 Customer Shopping & Checkout Flow
```mermaid
flowchart LR
    A[Browse / Search Products] --> B[View Product Details]
    B --> C[Add to Cart]
    C --> D{Logged In?}
    D -- No --> E[Save in Browser Cart]
    E --> F[Login / Register at Checkout]
    F --> G[Auto-Merge Guest Cart into MySQL Cart]
    D -- Yes --> H[Save in MySQL Cart]
    G --> I[Review Cart & Apply Coupon]
    H --> I
    I --> J[Select Delivery Address]
    J --> K{Payment Method}
    K -- Cash on Delivery --> L[Create Order & Deduct Stock]
    K -- Online Payment --> M[Open Payment Gateway]
    M --> N[Verify Signature on Backend]
    N -- Valid --> L
    N -- Failed --> O[Show Retry Payment Option]
    L --> P[Show Order Confirmation & Send Email]
```

### 9.2 Customer Order Cancellation & Tracking Flow
1. Customer opens **My Orders** and selects an order.
2. System displays the timeline built from `order_status_history` (showing timestamps for each stage).
3. If the order status is `Pending`, `Confirmed`, or `Processing`, a **Cancel Order** button is visible.
4. When clicked and confirmed, the backend updates the status to `Cancelled`, logs the reason/timestamp, restores the item quantities back to `products.stock_quantity`, and flags any prepaid online payment for refund.

### 9.3 Admin Daily Operations Flow
1. Admin logs into `/admin/login` and checks the **Dashboard** for new `Pending` orders and `Low Stock` alerts.
2. For new orders: Admin verifies items and payment status, updates status to `Confirmed` → `Processing` → `Packed` as warehouse staff pick and pack items.
3. Once handed to delivery staff, Admin updates status to `Out for Delivery`, then `Delivered` (which also marks COD payments as `Paid`).
4. For low-stock alerts: Admin opens **Inventory**, enters newly arrived stock counts, and saves.

---

## 10. System Architecture

SAKI SUPERMARKET uses a **Three-Tier Client–Server Architecture**. Each layer has one clear responsibility and communicates only through well-defined boundaries.

```mermaid
flowchart TB
    subgraph Client["1. Presentation Tier (Browser)"]
        UI["React.js + Tailwind CSS SPA<br/>(Customer Storefront + Admin Panel)"]
    end

    subgraph Server["2. Application Tier (Node.js + Express.js)"]
        RT["Routes (URL mapping)"]
        MW["Middleware (JWT Auth, Admin Guard, Validation, Rate Limit, Multer)"]
        CT["Controllers (Request/Response handling)"]
        SV["Services (Pricing, Coupons, Order Transactions, Payment Verify)"]
        MD["Models / Data Layer (Parameterized SQL Queries)"]
        RT --> MW --> CT --> SV --> MD
    end

    subgraph Data["3. Data & External Services Tier"]
        DB[("MySQL 8.x Database<br/>(InnoDB + ACID Transactions)")]
        PG["Payment Gateway<br/>(Razorpay / Stripe)"]
        EM["Email Service<br/>(SMTP / Nodemailer)"]
        FS["Image Storage<br/>(Local Uploads / Cloud CDN)"]
    end

    UI -- "HTTPS + JSON (REST API + Bearer JWT)" --> RT
    MD -- "mysql2 Connection Pool" --> DB
    SV --> PG
    SV --> EM
    MW --> FS
```

### Why This Architecture Works Well
- **Presentation Tier (React.js + Tailwind CSS):** Renders fast, interactive pages without full browser reloads. It sends requests via HTTP (`fetch` or `axios`) and **never performs trusted price or security decisions**.
- **Application Tier (Node.js + Express.js):** Acts as the brain and gatekeeper. Splitting Express into **Routes → Middleware → Controllers → Services → Models** prevents messy "spaghetti code":
  - *Routes* only define endpoints (e.g., `POST /api/orders`).
  - *Middleware* verifies JWT tokens, checks admin permissions, validates incoming data, and blocks abusive traffic.
  - *Controllers* unpack requests and return clean JSON responses.
  - *Services* hold core business rules (calculating delivery fees, verifying payments, running database transactions).
  - *Models* contain the SQL queries using parameterized placeholders (`?`) to talk safely to MySQL.
- **Data Tier (MySQL):** Stores all permanent records with strict relational integrity (foreign keys, unique constraints, and transactions).

---

## 11. Database Requirements

### 11.1 Engine & Standards
- **DBMS:** MySQL 8.x using the **InnoDB** storage engine (required for foreign keys and transactions).
- **Character Set:** `utf8mb4` (`utf8mb4_unicode_ci`) to support all text and currency symbols cleanly.
- **Money Precision:** All prices, discounts, and totals must use `DECIMAL(10, 2)`—never `FLOAT` or `DOUBLE`, which cause rounding errors.
- **Timestamps:** Every table includes `created_at` and `updated_at` timestamps.

### 11.2 Core Tables & Relationships

| Table Name | Purpose | Key Columns & Constraints |
| :--- | :--- | :--- |
| **`users`** | Customer accounts | `id` (PK), `full_name`, `email` (UNIQUE), `phone`, `password_hash`, `is_active`, `created_at` |
| **`admins`** | Store staff accounts | `id` (PK), `name`, `email` (UNIQUE), `password_hash`, `role` (`super_admin` / `staff`), `is_active` |
| **`password_reset_tokens`** | Temporary reset links | `id` (PK), `user_id` (FK → `users`), `token_hash`, `expires_at`, `used_at` |
| **`addresses`** | Customer delivery addresses | `id` (PK), `user_id` (FK → `users`), `recipient_name`, `phone`, `address_line1`, `address_line2`, `city`, `state`, `pincode`, `is_default` |
| **`categories`** | Supermarket aisles | `id` (PK), `name`, `slug` (UNIQUE), `image_url`, `is_active`, `display_order` |
| **`brands`** | Product manufacturers | `id` (PK), `name`, `slug` (UNIQUE), `logo_url`, `is_active` |
| **`products`** | Packaged grocery catalog | `id` (PK), `category_id` (FK), `brand_id` (FK), `sku` (UNIQUE), `name`, `slug` (UNIQUE), `pack_size`, `description`, `mrp`, `discount_price`, `stock_quantity`, `low_stock_threshold`, `image_url`, `is_featured`, `is_active`, `units_sold` |
| **`carts`** | Active cart per logged-in user | `id` (PK), `user_id` (UNIQUE FK → `users`) |
| **`cart_items`** | Items inside a cart | `id` (PK), `cart_id` (FK → `carts`), `product_id` (FK → `products`), `quantity` (UNIQUE pair: `cart_id` + `product_id`) |
| **`coupons`** | Discount promo codes | `id` (PK), `code` (UNIQUE), `discount_percent`, `max_discount_amount`, `min_order_amount`, `usage_limit`, `used_count`, `expires_at`, `is_active` |
| **`coupon_usages`** | Tracks who used which coupon | `id` (PK), `coupon_id` (FK), `user_id` (FK), `order_id` (FK) |
| **`orders`** | Customer order header & totals | `id` (PK), `order_number` (UNIQUE), `user_id` (FK), `coupon_id` (nullable FK), `shipping_address_snapshot` (JSON/text), `subtotal`, `discount_amount`, `coupon_discount`, `delivery_fee`, `total_amount`, `payment_method` (`COD`/`ONLINE`), `payment_status`, `order_status` |
| **`order_items`** | Line items purchased | `id` (PK), `order_id` (FK), `product_id` (FK), `product_name_snapshot`, `pack_size_snapshot`, `unit_price_paid`, `quantity`, `line_total` |
| **`order_status_history`** | Audit trail for order tracking | `id` (PK), `order_id` (FK), `status`, `note`, `changed_by_admin_id` (nullable FK), `created_at` |
| **`payments`** | Payment gateway transactions | `id` (PK), `order_id` (FK), `gateway_name`, `gateway_order_id`, `gateway_payment_id`, `amount`, `status` (`Pending`/`Paid`/`Failed`/`Refunded`), `raw_response` |
| **`reviews`** | Customer product ratings | `id` (PK), `product_id` (FK), `user_id` (FK), `rating` (1–5), `comment`, `is_visible` (UNIQUE pair: `product_id` + `user_id`) |
| **`newsletter_subscribers`** | Promo email subscribers | `id` (PK), `email` (UNIQUE), `subscribed_at` |

### 11.3 Critical Database Design Rules
- **Order Snapshots:** `orders` stores a copy of the delivery address, and `order_items` stores the product name and price at the moment of purchase. If an admin later changes a product's price or a user deletes an address, past invoices remain 100% accurate.
- **Indexes:** Add database indexes on frequently searched/filtered columns (`products.category_id`, `products.brand_id`, `products.name`, `orders.user_id`, `orders.order_status`, `orders.created_at`).
- **Concurrency Safety:** During checkout, wrap order creation, stock checks (`SELECT ... FOR UPDATE`), stock deduction, and cart clearing inside a single MySQL transaction.

---

## 12. API Requirements

The backend exposes a clean **RESTful JSON API** over HTTP/HTTPS.

### 12.1 API Conventions
- **Base Path:** `/api` (e.g., `/api/products`, `/api/orders`).
- **Standard JSON Response Structure:**
  - Success: `{ "success": true, "message": "...", "data": { ... }, "pagination": { ... } }`
  - Error: `{ "success": false, "message": "Human-readable error", "errors": [ ... ] }`
- **HTTP Status Codes:**
  - `200 OK` (Read/Update success), `201 Created` (Resource created), `400 Bad Request` (Invalid input), `401 Unauthorized` (Missing/expired JWT), `403 Forbidden` (Insufficient role), `404 Not Found`, `409 Conflict` (Duplicate email/SKU or insufficient stock), `422 Unprocessable Entity` (Validation errors), `500 Internal Server Error`.
- **Pagination & Filtering:** List endpoints support query parameters such as `?page=1&limit=20&search=rice&category=staples&brand=india-gate&minPrice=50&maxPrice=500&sort=price_asc`.

### 12.2 Endpoint Groups & Access Levels

| API Group | Base Route | Access Level | Core Responsibilities |
| :--- | :--- | :--- | :--- |
| **Health** | `/api/health` | Public | Confirms API server and MySQL pool are healthy. |
| **Auth** | `/api/auth` | Public / Logged-in | Register, customer login, admin login, forgot password, reset password. |
| **Users & Addresses** | `/api/users` | Customer (JWT) | Get/update profile, change password, CRUD delivery addresses. |
| **Categories & Brands** | `/api/categories`, `/api/brands` | Public (Read) | List active categories and brands for storefront menus and filters. |
| **Products** | `/api/products` | Public (Read) | List, search, filter, sort paginated products; get single product + related items. |
| **Cart** | `/api/cart` | Customer (JWT) | Get cart with recalculated totals, add item, update quantity, remove item, merge guest cart. |
| **Coupons** | `/api/coupons/validate` | Customer (JWT) | Validate a coupon code against current cart subtotal and user history. |
| **Orders** | `/api/orders` | Customer (JWT) | Place order (COD or initiate online), list own orders, view tracking timeline, cancel eligible order. |
| **Payments** | `/api/payments` | Customer (JWT) / Webhook | Create gateway order, verify payment signature, handle asynchronous gateway webhook. |
| **Reviews** | `/api/reviews` | Public (Read) / Customer (Write) | Read product reviews; post review (verified delivered buyers only). |
| **Newsletter** | `/api/newsletter` | Public | Subscribe email address to store updates. |
| **Admin Endpoints** | `/api/admin/*` | Admin Only (Admin JWT) | Dashboard stats/charts, CRUD products/categories/brands/coupons, upload images, restock inventory, manage orders/statuses, view customers, moderate reviews. |

---

## 13. Security Requirements

Security is built into every layer so customer data, store revenue, and admin controls stay protected:

1. **Password Protection (`bcrypt`):** Passwords are never stored or logged in plain text. Every password is salted and hashed with `bcrypt` (cost factor 10–12) before hitting MySQL.
2. **Stateless Authentication (`JWT`):** After login, the server issues a signed JWT with an expiration window (e.g., 1 day or 7 days). Protected routes verify the signature via `Authorization: Bearer <token>`.
3. **Strict Role Separation:** Customer tokens cannot access `/api/admin/*` routes. Admin middleware checks both a valid JWT signature and an explicit admin role/record before allowing access.
4. **Server-Side Source of Truth:** The backend **ignores** any prices, discounts, or totals sent by the frontend. It always reads product prices, coupon rules, and delivery thresholds fresh from MySQL.
5. **SQL Injection Prevention:** Every MySQL query uses parameterized placeholders (`?`) via the `mysql2` driver—never string concatenation.
6. **Input Validation & XSS Defense:** All request bodies and query parameters are validated on the server (e.g., `express-validator` or `Joi`). HTTP security headers are enforced with `helmet`, and React's safe JSX rendering prevents script injection.
7. **Brute-Force & Abuse Protection:** Login, registration, and password-reset endpoints use `express-rate-limit` to block automated guessing attacks.
8. **CORS & Secrets Management:** Cross-Origin Resource Sharing (`cors`) permits only the approved frontend domain. Database credentials, JWT secrets, and payment keys live strictly in `.env` files (never committed to Git).
9. **Safe File Uploads:** Product image uploads check file MIME type (JPEG/PNG/WebP only), restrict maximum file size (e.g., 2–5 MB), and assign randomized filenames.
10. **Safe Error Handling:** Production API responses return clean, generic error messages without exposing internal stack traces or database structure.

---

## 14. Testing Requirements

Before launching SAKI SUPERMARKET to real shoppers, testing must verify every layer:

| Testing Type | Recommended Tools | What Must Be Tested |
| :--- | :--- | :--- |
| **Unit Testing** | Jest (Backend), Vitest (Frontend) | Price discount math, delivery threshold calculation, coupon validation rules, cart quantity cap logic. |
| **API & Integration Testing** | Jest + Supertest, Postman | Every REST endpoint: valid requests, missing fields (`400`/`422`), unauthorized requests (`401`/`403`), duplicate email/SKU (`409`), stock deduction & rollback on failure. |
| **Frontend Component Testing** | Vitest + React Testing Library | Add/remove cart items, search/filter state changes, checkout form validation, login/register error messages. |
| **End-to-End (E2E) Manual / Scripted Flows** | Browser checklist (or Playwright) | Full journey: Register → Browse → Add to Cart → Apply Coupon → Checkout (COD & Test Online Payment) → Admin confirms & delivers order → Customer leaves review. |
| **Security & Edge-Case Verification** | Manual / Postman checks | Attempting admin routes with a customer JWT, tampering with product prices in checkout payload, testing expired password reset tokens, attempting SQL injection strings in search/login. |
| **Cross-Device & UI Testing** | Browser DevTools | Verifying zero horizontal overflow and clean readability at `360px`, `768px`, `1024px`, and `1440px`. |

---

## 15. Deployment Requirements

### 15.1 Environments
1. **Development (Local):** Runs locally on developer machines using `.env.development`, local MySQL, test payment keys, and a sandbox email inbox (e.g., Mailtrap/Ethereal).
2. **Staging (Pre-Production):** Optional cloud test environment mirroring production to verify builds before going live.
3. **Production (Live):** Publicly accessible via custom domain with HTTPS enabled, live payment keys, and real SMTP transactional emails.

### 15.2 Hosting & Infrastructure Plan
- **Frontend (React + Vite build):** Deployed as optimized static assets to a CDN/static host (e.g., Vercel, Netlify, Cloudflare Pages, or Nginx).
- **Backend (Node.js + Express):** Hosted on a Node-compatible cloud service or VPS (e.g., Render, Railway, AWS EC2, or DigitalOcean) managed by a process manager (`PM2` if on VPS) for automatic crash restarts.
- **Database (MySQL 8.x):** Hosted on a managed MySQL provider (e.g., Railway, Aiven, AWS RDS, or DigitalOcean Managed DB) with SSL connections enabled.
- **Product Images:** Stored in cloud object storage / media CDN (e.g., Cloudinary or AWS S3) in production so uploaded product photos are never lost when backend containers redeploy.

### 15.3 Production Go-Live Checklist
- [ ] **HTTPS / SSL:** Valid TLS certificates enforced on both frontend and backend domains.
- [ ] **Environment Variables:** All secrets (`DB_PASSWORD`, `JWT_SECRET`, `PAYMENT_SECRET`, `SMTP_PASS`) configured securely in host environment settings.
- [ ] **Database Initialization:** Schema migrations and initial category/admin seed scripts executed cleanly.
- [ ] **Automated Backups:** Daily automated MySQL backups enabled with verified restore procedure.
- [ ] **Monitoring & Logging:** Server error logging configured and uptime monitor pinging `GET /api/health`.
- [ ] **Documentation:** Project `README.md` finalized with setup instructions, `.env.example` template, and deployment steps.
