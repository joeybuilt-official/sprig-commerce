# Sprig Commerce — Brand-Independent Platform Architecture v1

**Status:** In-flight  
**Date:** 2027-01-01  
**License:** MIT  
**Repo:** https://github.com/joeybuilt-official/sprig-commerce  

---

## Core positioning

Sprig Commerce is a self-hostable, AI-native e-commerce platform — a Shopify alternative for merchants who want to own their store, data, and margins.

It is **not** a supplement-only platform. It is a general e-commerce platform whose first live tenant is Nava Bloom (women's hormonal wellness).

---

## Layered architecture

```
┌─────────────────────────────────────────┐
│  Brand / Shop Layer (tenant-specific)   │
│  - Theme, logo, domain, copy            │
│  - Product catalog for this shop        │
│  - Navigation, pages, blog              │
├─────────────────────────────────────────┤
│  Platform Layer (brand-independent)       │
│  - Shops / tenants                      │
│  - Products, variants, inventory        │
│  - Cart, checkout, orders               │
│  - Subscriptions & billing              │
│  - Customers & addresses                │
│  - Suppliers & supplier products        │
│  - Email flows (Resend)                 │
│  - Payments (Stripe)                    │
│  - Shipping (EasyPost)                  │
│  - Analytics & events                   │
│  - Admin dashboard                      │
│  - AI commerce assistant                │
├─────────────────────────────────────────┤
│  Infrastructure Layer                   │
│  - Next.js App Router                   │
│  - Supabase (self-hosted or cloud)      │
│  - Stripe                               │
│  - Resend                               │
│  - EasyPost                             │
│  - Coolify / HIVE deployment            │
└─────────────────────────────────────────┘
```

---

## Tenancy model

```
organizations (platform owners / SaaS customers)
  └── shops (brands / storefronts)
        └── products
        └── orders
        └── customers
        └── subscriptions
```

One organization can run multiple shops. Each shop gets:
- `slug.shop-domain.com` default subdomain
- optional custom domain (e.g., `navabloom.com`)
- independent theme, catalog, and settings

For Nava Bloom (Dustin's org):
- org: `joeybuilt` or `everyday-herbal`
- shop: `nava-bloom`
- domain: `navabloom.com`

---

## Core tables

### `organizations`
- `id` uuid pk
- `slug` text unique
- `name` text
- `owner_user_id` uuid → auth.users
- `billing_email` text
- `plan` enum: free, starter, growth, enterprise
- `stripe_customer_id` text
- `created_at`, `updated_at`

### `shops`
- `id` uuid pk
- `organization_id` uuid → organizations
- `slug` text unique within org
- `name` text
- `custom_domain` text nullable
- `default_domain` text (auto-generated, e.g., `nava-bloom.sprigcommerce.co`)
- `is_active` boolean
- `theme` jsonb (colors, fonts, logo_url, favicon_url)
- `dshea_disclaimer` text nullable (supplement shops only)
- `pregnancy_warning` text nullable
- `support_email` text
- `legal_entity` text
- `seller_address` jsonb
- `created_at`, `updated_at`

### `suppliers`
- `id` uuid pk
- `organization_id` uuid → organizations
- `name` text
- `slug` text unique within org
- `email` text
- `order_template` text (Handlebars/Mustache template)
- `created_at`, `updated_at`

### `products`
- `id` uuid pk
- `shop_id` uuid → shops
- `slug` text unique within shop
- `status` enum: draft, active, archived
- `customer_name` text
- `customer_description` text
- `category` text
- `tags` text[]
- `images` text[]
- `serving_size` text nullable
- `servings_per_container` integer nullable
- `allergens` text nullable
- `pregnancy_warning` text nullable
- `medical_condition_warning` text nullable
- `created_at`, `updated_at`

### `supplier_products`
- `id` uuid pk
- `product_id` uuid → products
- `supplier_id` uuid → suppliers
- `supplier_sku` text
- `supplier_name` text
- `cost_cents` integer
- `is_preferred` boolean
- `created_at`, `updated_at`

### `product_variants`
- `id` uuid pk
- `product_id` uuid → products
- `name` text (e.g., "1 bottle", "3 bottle")
- `sku` text unique
- `price_cents` integer
- `compare_at_price_cents` integer nullable
- `subscription_price_cents` integer nullable
- `subscription_enabled` boolean
- `weight_grams` integer nullable
- `dimensions` jsonb nullable
- `stripe_price_id` text nullable
- `stripe_product_id` text nullable
- `is_default` boolean
- `created_at`, `updated_at`

### `customers`
- `id` uuid pk
- `shop_id` uuid → shops
- `email` text
- `name` text
- `phone` text nullable
- `stripe_customer_id` text nullable
- `created_at`, `updated_at`

### `customer_addresses`
- `id` uuid pk
- `customer_id` uuid → customers
- `type` enum: shipping, billing
- `is_default` boolean
- `line1`, `line2`, `city`, `state`, `postal_code`, `country`

### `orders`
- `id` uuid pk
- `shop_id` uuid → shops
- `customer_id` uuid → customers
- `status` enum: pending, payment_confirmed, submitted_to_supplier, shipped, delivered, cancelled, refunded
- `payment_status` enum: pending, paid, failed, refunded
- `subscription_id` uuid nullable → subscriptions
- `total_cents` integer
- `tax_cents` integer
- `shipping_cents` integer
- `discount_cents` integer
- `currency` text default 'USD'
- `shipping_address` jsonb
- `billing_address` jsonb
- `stripe_checkout_session_id` text nullable
- `stripe_payment_intent_id` text nullable
- `supplier_order_email_sent_at` timestamp nullable
- `tracking_number` text nullable
- `notes` text
- `created_at`, `updated_at`

### `order_items`
- `id` uuid pk
- `order_id` uuid → orders
- `variant_id` uuid → product_variants
- `supplier_product_id` uuid → supplier_products
- `quantity` integer
- `unit_price_cents` integer
- `supplier_sku` text (denormalized)
- `supplier_name` text (denormalized)

### `subscription_plans`
- `id` uuid pk
- `variant_id` uuid → product_variants
- `interval_days` integer (default 90)
- `discount_percent` integer (default 15)
- `is_default` boolean
- `stripe_price_id` text nullable
- `created_at`, `updated_at`

### `subscriptions`
- `id` uuid pk
- `shop_id` uuid → shops
- `customer_id` uuid → customers
- `plan_id` uuid → subscription_plans
- `status` enum: active, paused, cancelled, past_due
- `start_date` date
- `next_billing_date` date
- `cancellation_reason` text nullable
- `created_at`, `updated_at`

### `subscription_orders`
- `id` uuid pk
- `subscription_id` uuid → subscriptions
- `order_id` uuid → orders
- `billing_date` date

### `email_templates`
- `id` uuid pk
- `shop_id` uuid → shops
- `trigger` enum: welcome, abandoned_cart, order_confirmation, shipping, supplier_order, replenishment, win_back
- `subject` text
- `body_html` text
- `body_text` text
- `from_name` text
- `from_email` text
- `delay_minutes` integer nullable
- `is_active` boolean

### `events`
- `id` uuid pk
- `shop_id` uuid → shops
- `event_type` text
- `payload` jsonb
- `created_at`

---

## Routing and domain resolution

Storefront request arrives:
1. Check `Host` header against `shops.custom_domain`
2. If no match, check against `shops.default_domain`
3. If no match, serve default Sprig landing page
4. Load shop config and theme
5. Render routes under `/[shop_slug]` internally if needed

For Nava Bloom:
- `navabloom.com` → shop `nava-bloom`
- `nava-bloom.sprigcommerce.co` → same shop
- `sprigcommerce.co` → default landing/marketing page

---

## Checkout and order flow

1. Customer adds item to cart (localStorage + server sync when logged in)
2. Customer proceeds to checkout
3. Server creates Stripe Checkout Session with line items
4. Customer pays on Stripe
5. Stripe webhook `checkout.session.completed` fires
6. Server creates `order` and `order_items`
7. Server sends customer order confirmation email
8. Server sends supplier order email with supplier SKU names
9. Admin dashboard shows new order
10. On fulfillment, status moves to `submitted_to_supplier` → `shipped` → `delivered`

---

## AI commerce assistant features

- Product description generation from supplier name + category
- SEO title/meta generation per product
- Email subject/body generation for flows
- Pricing and margin suggestions
- Inventory restock recommendations
- Ad creative brief generation
- Customer support draft responses

---

## Self-hosting vs SaaS

### Self-hosted (open source)
- Free, MIT licensed
- Merchant runs their own instance
- Uses their own Stripe, Resend, Supabase, EasyPost accounts
- Merchant owns all data

### Hosted SaaS (future)
- Sprig-hosted managed instances
- Multi-tenant platform
- Lower cost than Shopify
- Optional transaction fee or flat monthly pricing
- AI features as premium tier

---

## Phase plan

### Phase 1 — MVP storefront ✅
- Single shop (Nava Bloom)
- Hardcoded products
- Static-ish deploy
- Brand images

### Phase 2 — Real checkout and orders (in progress)
- Multi-tenant schema
- Cart persistence
- Stripe one-time checkout
- Order creation
- Customer + supplier emails

### Phase 3 — Subscriptions
- Subscription plans
- Customer portal
- Dunning/retry
- Pause/skip/cancel

### Phase 4 — Operations
- Admin dashboard
- Inventory tracking
- Shipping labels via EasyPost
- Order lifecycle

### Phase 5 — AI and SaaS
- AI assistant
- Email/SMS flow generation
- Hosted tier billing
- Multi-brand onboarding
