# Sprig Commerce

A self-hostable, AI-native e-commerce platform. A Shopify alternative for merchants who want to own their store, data, and margins.

Sprig is **not** industry-specific. It is a general e-commerce platform whose first live shop is [Nava Bloom](https://navabloom.com) — a women's hormonal wellness brand. Future brands run on the same codebase as separate tenants.

## Why Sprig?

Shopify is powerful, but it locks merchants into a closed ecosystem with rising fees and platform risk. Sprig is different:

- **Self-hostable by default** — run on your own server, VPS, or Coolify/HIVE. Own your data.
- **No transaction fees** — keep your margin. Use your own Stripe account.
- **AI-native** — built-in product description, SEO, email, and merchandising assistance.
- **Multi-brand / multi-tenant** — run one store or dozens under one organization.
- **MIT licensed** — open source, no lock-in.

## Features

- Multi-tenant shops with custom domains
- Product catalog with variants and subscriptions
- Stripe checkout + webhooks
- Order management and supplier workflows
- Customer email flows via Resend
- Admin dashboard
- AI commerce assistant (planned)

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase (Postgres + Auth)
- Stripe
- Resend
- EasyPost

## Local Development

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
SUPABASE_URL=https://...
SUPABASE_SERVICE_ROLE_KEY=...
SUPABASE_ANON_KEY=...
RESEND_API_KEY=re_...
EASYPOST_API_KEY=EZ...
```

Never commit real keys to the repository.

## Build

```bash
npm run build
```

For static export:

```bash
npm run build:static
```

## Deployment

Sprig is designed to deploy on:
- Coolify
- HIVE
- Any Docker host
- Vercel (if preferred)

The production target is a full Next.js app with API routes — not a static export — because checkout sessions, webhooks, and order emails require server-side code.

## Project Structure

- `app/` — Next.js App Router pages and API routes
- `components/` — Shared UI components
- `lib/` — Server actions, integrations, and utilities
- `supabase/` — Database migrations
- `docs/` — Architecture and operations docs

## Multi-tenancy

One organization can run multiple shops. Each shop gets:

- A default subdomain: `slug.yourplatform.com`
- An optional custom domain: `yourbrand.com`
- Independent theme, catalog, orders, and customers

```
organizations
  └── shops
        └── products
        └── orders
        └── customers
        └── subscriptions
```

## First tenant: Nava Bloom

Nava Bloom is the reference implementation. Its assets and seed data are included in `docs/` and `supabase/seed.sql` as a working example.

## Roadmap

### Phase 1 — MVP storefront ✅
- Single shop (Nava Bloom)
- Product catalog and PDPs
- Cart UI
- Static deploy

### Phase 2 — Checkout and orders
- Stripe one-time checkout
- Order creation
- Customer + supplier emails

### Phase 3 — Subscriptions
- Subscription plans and billing
- Customer portal
- Dunning/retry

### Phase 4 — Operations
- Admin dashboard
- Inventory tracking
- Shipping labels

### Phase 5 — AI and SaaS
- AI commerce assistant
- Hosted tier

## Contributing

This is an early-stage project. Issues and PRs are welcome once we open contribution guidelines. For now, the core team is building the foundation.

## License

MIT — see [LICENSE](./LICENSE).

Copyright (c) 2026 Joeybuilt, LLC
