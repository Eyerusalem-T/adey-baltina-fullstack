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

