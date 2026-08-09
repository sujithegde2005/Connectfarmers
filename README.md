# ConnectFarmer — Modern Full-Stack Agricultural Marketplace

ConnectFarmer is a modern, high-trust Indian agricultural marketplace connecting local farmers and producers directly with conscious customers, managed by platform administrators.

---

## 🌟 Key Features

### 1. Customer Experience
- **Homepage**: Hero showcase, global search, category navigation, featured products, local farmer highlights, why ConnectFarmer, how it works, and producer CTAs.
- **Product Discovery**: Dynamic search by product name, category, farmer name, farm location (state/district), organic status, and price range.
- **Product Variants**: Support for unit packs (250g, 500g, 1kg, 500ml) with real-time price updates and inventory validation.
- **Farmer Profiles**: Dedicated farm pages displaying farm stories, location, farming practices (Organic, Natural, ZBNF, Biodynamic), photos, and product listings.
- **Multi-Step Checkout**: Address input -> Summary -> Payment selection (Razorpay online or Cash on Delivery) -> Order confirmation.
- **Order Tracking**: Comprehensive customer order history and item status tracking.

### 2. Farmer Portal
- **Onboarding**: Farm registration with location, farming type, practices, and bank details (starts as `PENDING_APPROVAL`).
- **Dashboard**: Track active harvest listings, incoming customer orders, fulfillment status updates (`PENDING`, `PROCESSING`, `SHIPPED`, `DELIVERED`), and total sales revenue.
- **Inventory Management**: Create and manage products, set stock quantities, prices, and organic flags.

### 3. Admin Governance Portal
- **Metrics Dashboard**: Total customers, total farmers, pending farmer approvals, total products, marketplace orders, and total platform revenue.
- **Farmer Approvals**: Approve or reject new farmer onboarding applications with reasons.
- **Platform Management**: Category oversight and product listing moderation.

### 4. Legacy URL Redirect Engine & Domain Agnostic Architecture
- **301 Legacy Redirect Engine**: Intercepts old ConnectFarmer URLs (`/product.php?id=*`, `/farmer.php?id=*`, etc.) and redirects them via HTTP 301 to modern canonical routes.
- **Domain Migration Ready**: Configurable via environment variables to transition seamlessly from initial testing domain (`connectfarmers.com`) to final production (`connectfarmer.com`).

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14+ (App Router, Server Actions, API Routes, TypeScript)
- **Styling**: Tailwind CSS + Custom CSS Variables (Rich Indian agricultural palette: emerald greens, warm harvest ambers, terracotta)
- **Database & ORM**: PostgreSQL with Prisma ORM
- **Authentication**: JWT & HTTP-Only Secure Cookie Session Auth with Role-Based Access Control (`CUSTOMER`, `FARMER`, `ADMIN`)
- **Payments**: Razorpay Integration Abstraction (with simulated mock mode for dev/testing)
- **Containerization & Deployment**: Docker, `docker-compose.yml`, Nginx, GitHub Actions CI/CD

---

## 🚀 Quick Local Setup

### 1. Prerequisites
- Node.js `v18+` or `v22+`
- PostgreSQL database URL (e.g. from Supabase / Neon / Railway / Local Postgres)

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and set your database URL:
```bash
cp .env.example .env
```

Example `.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/connectfarmer?schema=public"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
JWT_SECRET="connectfarmer-super-secret-jwt-key-2026"
ADMIN_EMAIL="admin@connectfarmer.com"
ADMIN_PASSWORD="AdminPassword123!"
RAZORPAY_KEY_ID="rzp_test_connectfarmer_key_id"
RAZORPAY_KEY_SECRET="rzp_test_connectfarmer_secret"
```

### 4. Push Database Schema & Seed Realistic Indian Agriculture Data
```bash
npx prisma db push
npx prisma db seed
```

This seeds:
- **1 Admin Account**: `admin@connectfarmer.com` / `AdminPassword123!`
- **10 Verified Farmers**: Ravi Organic Farm (Coorg), Green Valley Spices (Wayanad), Sahyadri Orchards (Devgad), Kongu Millets (Erode), Mandya Jaggery, etc.
- **50 Products**: Organic Honey, Malabar Black Pepper, Cardamom, Alphonso Mangoes, Jackfruit Chips, Ragi, A2 Vedic Ghee, Rajamudi Rice, etc.
- **15 Categories**, **20 Customers**, **30 Orders**, and **Legacy 301 Redirect Mappings**.

### 5. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🐳 Docker Setup

To run using Docker Compose:
```bash
docker-compose up --build
```

---

## 🌐 Domain Migration (connectfarmers.com -> connectfarmer.com)

When migrating from testing domain `connectfarmers.com` to `connectfarmer.com`:
1. Update environment variable `NEXT_PUBLIC_APP_URL=https://connectfarmer.com` in production `.env`.
2. Update Nginx proxy host headers in `docker/nginx.conf`.
3. Canonical metadata, OpenGraph tags, sitemap, and payment callbacks update automatically without code changes.
