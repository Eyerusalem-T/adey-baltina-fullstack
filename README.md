# Adey Baltina — Ethiopian Online Market

A full online store: customers browse freely, sign up to buy, and pay with
Telebirr, CBE Birr, bank transfer, or cash on delivery. A single admin
account controls every product, category, order, payment, ad banner and
review.

```
adey-balitina/
├── backend/   NestJS + Prisma + PostgreSQL API
├── frontend/  Next.js + Tailwind storefront and admin dashboard
└── docker/    docker-compose.yml to run everything together
```

## Quick start (Docker — recommended)

1. Copy env files and fill in real values where you have them:
   ```
   cp backend/.env.example backend/.env
   cp frontend/.env.local.example frontend/.env.local
   ```
2. From the `docker/` folder:
   ```
   cd docker
   docker compose up --build
   ```
3. Seed the database (creates categories + the admin account):
   ```
   docker compose exec backend npm run prisma:seed
   ```
4. Visit:
   - Storefront: http://localhost:3000
   - API: http://localhost:4000/api
   - Sign in as admin with `eyerusalem0201@gmail.com` and the password set
     in `ADMIN_SEED_PASSWORD` .

## Running locally without Docker

**Backend**
```
cd backend
npm install
cp .env.example .env        # edit DATABASE_URL etc.
npx prisma migrate dev      # creates tables
npm run prisma:seed         # creates admin + categories
npm run start:dev           # http://localhost:4000/api
```

**Frontend**
```
cd frontend
npm install
cp .env.local.example .env.local
npm run dev                 # http://localhost:3000
```

## What's included

**Storefront (public, no sign-up needed to browse)**
- Home, Shop (with search/price/category/stock filters + sort), Category
  pages, About, Contact
- Product page with quantity picker, stock status
- Dark/light theme toggle
- Sign-up required only at Cart / Checkout
- Cart with live backend-computed totals, favorites (wishlist) with heart
  icon, price shown directly on product images
- Account page: edit profile & delivery address, order history with
  payment + delivery status, saved favorites

**Admin (single admin account, `eyerusalem0201@gmail.com`)**
- Dashboard: today's sales, revenue, orders, customers, product count,
  pending orders, recent orders, top-selling products
- Products: full CRUD, images, pricing, best-seller flag
- Categories: CRUD
- Inventory: quick stock adjustment with low-stock highlighting
- Orders: status updates, itemized view, delivery address
- Payments: filter by status, mark manual payments (bank transfer / COD) as paid
- Reviews: moderate/delete
- Reports: 7-day sales chart, best sellers, low-stock alerts
- Customers: list of all registered users
- Ads: homepage banner management (create/hide/delete)
- Settings: admin profile, theme

## Payments — Telebirr

`backend/src/payments/telebirr.service.ts` contains the integration point.
Telebirr requires merchant credentials from ethiotelecom's onboarding
portal (`TELEBIRR_APP_ID`, `TELEBIRR_APP_KEY`, `TELEBIRR_SHORT_CODE`,
`TELEBIRR_PUBLIC_KEY` in `.env`). Until those are set, the API returns a
mock checkout URL so you can test the full order flow end-to-end. Once you
have real credentials, replace the `TODO` section with RSA-signed requests
per Telebirr's spec.

## Notifications

Order confirmations, status updates, and payment receipts are sent by
email via `nodemailer` (`backend/src/notifications`). Set `SMTP_HOST`,
`SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `MAIL_FROM` in `backend/.env`.
A Gmail App Password, SendGrid, or Mailgun SMTP all work.

## Security notes before going live

- Change `ADMIN_SEED_PASSWORD` and `JWT_SECRET` to strong random values.
- Put the API behind HTTPS.
- Rotate the Telebirr keys and never commit `.env` files (already
  gitignored).
