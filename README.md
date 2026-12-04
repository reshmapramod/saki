# SAKI SUPERMARKET — Full-Stack E-Commerce Platform

An e-commerce supermarket web application focused on **packaged groceries and everyday household essentials** (rice, dhals, biscuits, chocolates, snacks, namkeen, cooking essentials, beverages, soaps, shampoos, detergents, and home care).

## Foundation Documents
- [Software Requirements Specification (SRS)](./SAKI_SUPERMARKET_SRS.md)
- [UI/UX Design System & Wireframes](./SAKI_SUPERMARKET_DESIGN_SPEC.md)

## Tech Stack
- **Frontend:** React.js (Vite), JavaScript, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express.js, REST API, JWT, bcrypt, express-validator, helmet, cors
- **Database:** MySQL 8.x (`mysql2` connection pool with parameterized queries)

## Folder Structure
```text
saki/
├── SAKI_SUPERMARKET_SRS.md
├── SAKI_SUPERMARKET_DESIGN_SPEC.md
├── database/
│   ├── schema.sql          # MySQL 8.x tables, constraints & indexes
│   └── seed.sql            # 8 aisles, 16 brands, 32 packaged products, coupons & demo accounts
├── backend/
│   ├── .env.example        # Copy to .env and fill credentials
│   ├── uploads/            # Local product image uploads (development)
│   └── src/
│       ├── config/         # Environment & MySQL pool
│       ├── controllers/    # Express request/response handlers
│       ├── middleware/     # JWT auth, error handling, 404
│       ├── models/         # Parameterized SQL queries
│       ├── routes/         # REST API route definitions
│       ├── services/       # Business rules & transactions
│       ├── utils/          # Standardized JSON responses
│       ├── app.js
│       └── server.js
└── frontend/
    ├── .env.example        # Copy to .env
    ├── public/logo-saki.png
    └── src/
        ├── api/            # Axios client with JWT interceptor
        ├── components/     # Layout & reusable UI components
        └── pages/          # Customer storefront & admin shell pages
```

## Quick Start (Local Development)

### 1. Setup MySQL Database
Open MySQL Workbench (or `mysql` CLI) and run:
1. `database/schema.sql`
2. `database/seed.sql`

### 2. Setup Backend
```powershell
cd backend
Copy-Item .env.example .env
# Edit .env with your MySQL password and JWT secrets
npm install
npm run dev
```
Backend runs on `http://localhost:5000` (`GET /api/health` checks MySQL connectivity).

### 3. Setup Frontend
```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

## Demo Seed Accounts
- **Admin:** `admin@sakisupermarket.local` / `Admin@123`
- **Customer:** `priya@example.com` / `Customer@123`
