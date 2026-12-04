# UI/UX Design System & Page Wireframe Specification
## SAKI SUPERMARKET — Phase 2 Design Foundation

**Document Version:** 1.0  
**Based On:** [SAKI_SUPERMARKET_SRS.md](./SAKI_SUPERMARKET_SRS.md) & Brand Logo (`Gemini_Generated_Image_akdcxyakdcxyakdc.png`)  
**Confirmed v1 Defaults:** INR (₹) MRP inclusive of GST | Delivery: ₹40 flat, Free at ₹499+ | Payments: Cash on Delivery & Razorpay (Test Mode)  

---

## 1. Brand Identity & Color System (Derived from Your Logo)

Your SAKI SUPERMARKET logo blends trust, warmth, and everyday grocery freshness. Below is the exact color system designed for Tailwind CSS so every button, badge, and card matches your brand identity while maintaining strong WCAG AA readability.

| Role | Color Name | Hex Code | Where to Use |
| :--- | :--- | :--- | :--- |
| **Primary Brand** | Deep Navy | `#1B2A4A` | Top announcement bar, headings, primary navigation text, footer background, admin sidebar |
| **Primary Action (CTA)** | SAKI Orange | `#E85D22` | "Add to Cart", "Checkout", "Place Order", active promo badges, primary action buttons |
| **Primary Action Hover** | Burnt Orange | `#C94B16` | Hover/pressed state for orange primary buttons |
| **Success / Freshness** | Supermarket Green | `#2E6F40` | "In Stock" badges, "Free Delivery Unlocked", discount % tags, order delivered status |
| **Accent / Premium** | Warm Gold | `#C59B38` | Star ratings, "Featured" badges, logo border accents, category highlights |
| **Page Background** | Warm Off-White | `#FAF8F5` | Main storefront canvas (reduces harsh glare while browsing long grocery lists) |
| **Card Surface** | Pure White | `#FFFFFF` | Product cards, checkout panels, modals, admin KPI cards |
| **Subtle Surface** | Soft Sand / Slate | `#F1F5F9` | Search bar background, table headers, secondary badges |
| **Body Text** | Charcoal | `#1E293B` | Product descriptions, prices, form labels |
| **Muted Text** | Slate Gray | `#64748B` | Pack sizes (`500g`), original strikethrough MRP, helper hints |
| **Warning / Low Stock** | Amber | `#D97706` | "Only Few Left" badge, Pending order status |
| **Danger / Error** | Crimson | `#DC2626` | "Out of Stock", form validation errors, Cancel Order button |

---

## 2. Typography & Spacing System

- **Font Family (Simple, Clean, High-Legibility):**
  - **Headings & Brand:** `Plus Jakarta Sans` or `Poppins` (SemiBold / Bold) — friendly and crisp for category headers and prices.
  - **Body & UI Controls:** `Inter` (Regular / Medium / SemiBold) — easy to scan product weights, pack sizes, and order tables.
- **Type Scale:**
  - Page Titles (`H1`): `28px–32px` (mobile) / `36px` (desktop)
  - Section Headings (`H2`): `22px–24px`
  - Product Card Title: `15px–16px` (clamped to 2 lines max so cards stay aligned)
  - Price Display: `18px` Bold (`#1B2A4A`) + `13px` strikethrough MRP (`#64748B`)
  - Body & Labels: `14px–16px`
- **Layout Grid & Breakpoints:**
  - Max content width: `1280px` (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`)
  - Responsive Product Grid: **2 columns** on mobile (`360px+`), **3 columns** on tablet (`768px+`), **4–5 columns** on desktop (`1024px–1440px`).
  - Border Radius: `12px` (`rounded-xl`) on product/info cards, `8px` (`rounded-lg`) on buttons and inputs.

---

## 3. Logo Placement & Navigation Header

- **Logo File:** Place a clean cropped version of `Gemini_Generated_Image_akdcxyakdcxyakdc.png` (recommended filename: `logo-saki.png` or `logo-saki.webp`) inside the frontend public/assets folder.
- **Desktop Header (`height: 72px`, sticky):**
  1. **Left:** Circular/emblem SAKI logo (`44px × 44px`) + **"SAKI SUPERMARKET"** text mark linking to `/`.
  2. **Center:** Wide rounded search bar (`"Search rice, biscuits, shampoo, detergent..."`) with search icon button.
  3. **Right:** Category quick-dropdown (`Shop Aisles`), Account menu (`Login / Register` or `Hi, <Name>`), and Orange/Navy **Cart Button** with live item count badge + subtotal pill.
- **Mobile Header (`360px–767px`):**
  - **Row 1:** Hamburger menu icon | SAKI Logo + Name | Account icon + Cart icon with badge.
  - **Row 2:** Full-width search bar pinned directly below Row 1 so mobile shoppers can search immediately.
- **Top Announcement Strip:** Deep Navy (`#1B2A4A`) slim bar: *"Free Delivery on orders ₹499+ | Packaged Groceries Delivered Fast"*.

---

## 4. Core Reusable UI Components

1. **Product Card (The Most Important Component):**
   - Top-left badge: Green pill (`20% OFF`) if discounted; Amber pill (`Featured`) optional.
   - Clean `1:1` square product photo container with subtle border.
   - Brand name in muted small caps (`BRITANNIA`, `INDIA GATE`).
   - Product name (max 2 lines) + Pack size pill (`500 g`, `1 L`, `Pack of 3`).
   - Price row: Bold Discount Price (`₹85`) + Strikethrough MRP (`₹100`).
   - Stock indicator: Green dot (`In Stock`), Amber (`Only 4 left`), or Red (`Out of Stock`).
   - Bottom Action: Full-width **Add to Cart** orange button; once added, morphs smoothly into a **`-  2  +`** quantity stepper! Disabled gray button if Out of Stock.

2. **Category Card:**
   - Rounded card with soft tinted background, centered category icon/photo, category title (`Biscuits & Snacks`), and item count (`24 items`).

3. **Free-Delivery Progress Bar (Cart & Mini-Cart):**
   - Visual green progress bar showing: *"Add ₹120 more to unlock FREE Delivery!"* → turns solid green *"You've unlocked FREE Delivery!"* once subtotal reaches ₹499.

4. **Order Status Stepper / Timeline:**
   - Horizontal (desktop) / Vertical (mobile) 6-step tracker:
     `Pending` → `Confirmed` → `Processing` → `Packed` → `Out for Delivery` → `Delivered`.
   - Completed steps show green checkmarks; current step pulses softly; cancelled orders display a clear red cancellation banner with reason/timestamp.

---

## 5. Page Wireframes (Simple Blueprints)

### 5.1 Homepage (`/`)
```text
+-------------------------------------------------------------------+
| [NAVY BAR] Free Delivery on orders ₹499+ | Same-day dispatch      |
+-------------------------------------------------------------------+
| [LOGO] SAKI SUPERMARKET   [ Search groceries, snacks... ]  [User][Cart(3)] |
+-------------------------------------------------------------------+
| [HERO BANNER]                                                     |
|   Everyday Packaged Groceries & Home Essentials                   |
|   Biscuits, Rice, Dhals, Soaps & More — Delivered to Your Door    |
|   [ Shop All Groceries -> ]                                       |
+-------------------------------------------------------------------+
| Shop by Supermarket Aisle (Grid of Categories)                    |
|  [Rice & Dhals] [Biscuits & Cookies] [Chocolates] [Snacks/Namkeen]|
|  [Cooking Oils] [Beverages]          [Soaps/Care] [Detergents]    |
+-------------------------------------------------------------------+
| Super Saver Deals (Discounted Products Carousel / 4-col Grid)     |
|  [Card] [Card] [Card] [Card]                                      |
+-------------------------------------------------------------------+
| Best Sellers & Pantry Staples (4-col Grid)                        |
|  [Card] [Card] [Card] [Card]                                      |
+-------------------------------------------------------------------+
| [PROMO STRIP] Use code SAKI10 for 10% OFF orders above ₹599!      |
+-------------------------------------------------------------------+
| New Arrivals (4-col Grid)                                         |
+-------------------------------------------------------------------+
| Newsletter Signup ("Get weekly grocery deals") + Dark Navy Footer |
+-------------------------------------------------------------------+
```

### 5.2 Shop & Category Page (`/shop`, `/category/:slug`)
```text
+-------------------------------------------------------------------+
| Breadcrumb: Home > Biscuits & Snacks           Sort: [Popular v]  |
+-------------------+-----------------------------------------------+
| FILTERS (Sidebar) | PRODUCT GRID (4 cols desktop / 2 cols mobile) |
| - Categories      |  [Product Card] [Product Card] [Product Card] |
| - Brands          |  [Product Card] [Product Card] [Product Card] |
| - Price Range     |  [Product Card] [Product Card] [Product Card] |
| - In Stock Only   |                                               |
| [Clear Filters]   |  [ < Prev   1  2  3   Next > ]                |
+-------------------+-----------------------------------------------+
```
*(On mobile, Filters collapse into a clean **"Filter"** button that opens a slide-up drawer.)*

### 5.3 Product Detail Page (`/product/:slug`)
```text
+-------------------------------------------------------------------+
| Home > Staples > Rice > India Gate Basmati Rice                   |
+-------------------------------+-----------------------------------+
|                               | Brand: INDIA GATE                 |
|    [ Main Product Image ]     | India Gate Classic Basmati Rice   |
|                               | Pack Size: 5 kg   SKU: SAKI-104   |
|   [Thumb1] [Thumb2] [Thumb3]  | ★★★★☆ 4.6 (28 reviews)            |
|                               | ₹549  (MRP ₹650)  [16% OFF]       |
|                               | ● In Stock                        |
|                               | Qty: [- 1 +]  [ Add to Cart ]     |
|                               | [ Buy Now ]                       |
|                               | Highlights & Description...       |
+-------------------------------+-----------------------------------+
| Customer Reviews (Average Rating + Verified Buyer Comments)       |
+-------------------------------------------------------------------+
| Related Products (4-col Grid)                                     |
+-------------------------------------------------------------------+
```

### 5.4 Shopping Cart & Checkout (`/cart` & `/checkout`)
- **Cart Page (`/cart`):** Left column (70%) lists cart items with thumbnail, pack size, unit price, `[- qty +]` stepper, line total, and remove icon. Right column (30%) shows the **Free Delivery Bar**, **Coupon Input**, and **Price Breakdown** (`Subtotal`, `Product Savings`, `Coupon Discount`, `Delivery Fee`, `Total Payable`) + **Proceed to Checkout**.
- **Checkout Page (`/checkout`):** Clean 2-column layout:
  - Left: **Step 1 — Delivery Address** (select saved radio card or "+ Add New Address"), **Step 2 — Payment Method** (`Cash on Delivery` vs `Pay Online with Razorpay`).
  - Right: Sticky **Order Summary** + **Place Order** button.

### 5.5 Admin Panel Layout (`/admin/*`)
```text
+------------------+------------------------------------------------+
| [SAKI ADMIN]     | Top Bar: Page Title      [Admin Name] [Logout] |
|                  +------------------------------------------------+
| > Dashboard      | [Total Revenue] [Orders] [Pending] [Low Stock] |
| > Products       +------------------------------------------------+
| > Categories     | Sales Chart (Last 7 / 30 Days)                 |
| > Brands         +------------------------------------------------+
| > Inventory      | Recent Orders Table                            |
| > Orders         |  Order # | Customer | Total | Status | Action  |
| > Customers      |  SAKI-.. | Priya R. | ₹840  | Pending| [View]  |
| > Coupons        |                                                |
+------------------+------------------------------------------------+
```

---

## 6. Design Sign-Off & Next Step
With **Phase 1 ([SAKI_SUPERMARKET_SRS.md](./SAKI_SUPERMARKET_SRS.md))** and **Phase 2 ([SAKI_SUPERMARKET_DESIGN_SPEC.md](./SAKI_SUPERMARKET_DESIGN_SPEC.md))** complete, the next step is **Phase 3 & 5 Foundation**: setting up the project folder structure (`frontend/` + `backend/`), creating `.env.example`, and writing the MySQL `schema.sql` and `seed.sql` files.
