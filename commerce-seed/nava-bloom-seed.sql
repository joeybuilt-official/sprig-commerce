-- Seed data for Nava Bloom shop in Sprig Commerce
-- Uses brand-independent schema from sprig-commerce-schema-v1.sql

BEGIN;

-- Organization
INSERT INTO public.organizations (id, slug, name, owner_user_id, billing_email, plan)
VALUES (
  '11111111-1111-1111-1111-111111111111',
  'everyday-herbal',
  'Everyday Herbal',
  NULL,
  'dustin@everydayherbal.com',
  'free'
);

-- Shop
INSERT INTO public.shops (
  id, organization_id, slug, name, custom_domain, default_domain, is_active,
  theme, dshea_disclaimer, pregnancy_warning, support_email, legal_entity
) VALUES (
  '22222222-2222-2222-2222-222222222222',
  '11111111-1111-1111-1111-111111111111',
  'nava-bloom',
  'Nava Bloom',
  'navabloom.com',
  'nava-bloom.sprigcommerce.co',
  true,
  '{"primaryColor": "#4A6741", "secondaryColor": "#F3E9DC", "fontHeading": "Lora", "fontBody": "Inter", "logoUrl": "/images/logo-lockup.png", "faviconUrl": "/images/favicon.svg"}'::jsonb,
  'These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.',
  'If you are pregnant, nursing, taking medication, or have a medical condition, consult your healthcare provider before use.',
  'hello@navabloom.com',
  'Everyday Herbal, LLC'
);

-- Supplier
INSERT INTO public.suppliers (
  id, organization_id, slug, name, email, order_template
) VALUES (
  '33333333-3333-3333-3333-333333333333',
  '11111111-1111-1111-1111-111111111111',
  'grandmas-herbs',
  'Grandma''s Herbs',
  'orders@grandmasherbs.com',
  'Hi Grandma''s Herbs team, please ship order #{{order_number}} for Nava Bloom to: {{shipping_address}}. Items: {{#each items}} {{supplier_name}} (ID: {{supplier_sku}}) x{{quantity}} {{/each}}. Please confirm receipt and provide tracking when shipped.'
);

-- Products
INSERT INTO public.products (
  id, shop_id, slug, status, customer_name, customer_description, category, tags,
  images, serving_size, servings_per_container, allergens, pregnancy_warning
) VALUES
(
  '44444444-4444-4444-4444-444444444444',
  '22222222-2222-2222-2222-222222222222',
  'harmony',
  'active',
  'Harmony',
  'A grounding blend of herbs traditionally used to support women through the menopause and perimenopause transition.',
  'Hormonal Balance',
  ARRAY['perimenopause', 'menopause', 'hormonal balance'],
  ARRAY['/images/harmony.png'],
  '2 capsules',
  30,
  NULL,
  'Not intended for use during pregnancy. Consult your healthcare provider if nursing or taking medications.'
),
(
  '55555555-5555-5555-5555-555555555555',
  '22222222-2222-2222-2222-222222222222',
  'daily-balance',
  'active',
  'Daily Balance',
  'Daily botanical support for hormonal equilibrium and cycle comfort.',
  'Hormonal Balance',
  ARRAY['hormones', 'cycle support', 'mood', 'energy'],
  ARRAY['/images/daily-balance.png'],
  '2 capsules',
  30,
  NULL,
  'Consult your healthcare provider before use if pregnant, nursing, or taking medications.'
),
(
  '66666666-6666-6666-6666-666666666666',
  '22222222-2222-2222-2222-222222222222',
  'feminine-vitality',
  'active',
  'Feminine Vitality',
  'Botanical support for feminine energy, vitality, and overall wellness.',
  'Women''s Wellness',
  ARRAY['vitality', 'energy', 'women''s health'],
  ARRAY['/images/feminine-vitality.png'],
  '2 capsules',
  30,
  NULL,
  'Consult your healthcare provider before use if pregnant, nursing, or taking medications.'
),
(
  '77777777-7777-7777-7777-777777777777',
  '22222222-2222-2222-2222-222222222222',
  'radiant-woman',
  'active',
  'Radiant Woman',
  'Daily herbal nourishment for energy, healthy appearance, and overall well-being.',
  'Daily Wellness',
  ARRAY['daily wellness', 'energy', 'women''s wellness'],
  ARRAY['/images/radiant-woman.png'],
  '2 capsules',
  30,
  NULL,
  'Consult your healthcare provider before use if pregnant, nursing, or taking medications.'
),
(
  '88888888-8888-8888-8888-888888888888',
  '22222222-2222-2222-2222-222222222222',
  'calm-and-clear',
  'active',
  'Calm & Clear',
  'Herbal calm for busy days and restless nights. Traditionally used to promote a balanced mood.',
  'Stress & Mood',
  ARRAY['stress', 'calm', 'mood', 'sleep'],
  ARRAY['/images/calm-clear.png'],
  '2 capsules',
  30,
  NULL,
  'Consult your healthcare provider before use if pregnant, nursing, or taking medications.'
);

-- Supplier products (dual naming / cost)
INSERT INTO public.supplier_products (
  id, product_id, supplier_id, supplier_sku, supplier_name, cost_cents, is_preferred
) VALUES
(
  'a1111111-1111-1111-1111-111111111111',
  '44444444-4444-4444-4444-444444444444',
  '33333333-3333-3333-3333-333333333333',
  'menopause-perimenopause',
  'Menopause & Perimenopause',
  1000,
  true
),
(
  'a2222222-2222-2222-2222-222222222222',
  '55555555-5555-5555-5555-555555555555',
  '33333333-3333-3333-3333-333333333333',
  'hormone-support',
  'Hormone Support',
  1067,
  true
),
(
  'a3333333-3333-3333-3333-333333333333',
  '66666666-6666-6666-6666-666666666666',
  '33333333-3333-3333-3333-333333333333',
  'female-support',
  'Female Support',
  1067,
  true
),
(
  'a4444444-4444-4444-4444-444444444444',
  '77777777-7777-7777-7777-777777777777',
  '33333333-3333-3333-3333-333333333333',
  'daily-diva-for-women',
  'Daily Diva For Women',
  1377,
  true
),
(
  'a5555555-5555-5555-5555-555555555555',
  '88888888-8888-8888-8888-888888888888',
  '33333333-3333-3333-3333-333333333333',
  'naturall-calm',
  'NaturALL Calm',
  1096,
  true
);

-- Product variants
INSERT INTO public.product_variants (
  id, product_id, name, sku, price_cents, compare_at_price_cents,
  subscription_price_cents, subscription_enabled, is_default
) VALUES
(
  'b1111111-1111-1111-1111-111111111111',
  '44444444-4444-4444-4444-444444444444',
  '1 bottle',
  'NB-HARMONY-01',
  2800,
  3200,
  2380,
  true,
  true
),
(
  'b2222222-2222-2222-2222-222222222222',
  '55555555-5555-5555-5555-555555555555',
  '1 bottle',
  'NB-DAILY-01',
  2800,
  3000,
  2380,
  true,
  true
),
(
  'b3333333-3333-3333-3333-333333333333',
  '66666666-6666-6666-6666-666666666666',
  '1 bottle',
  'NB-FEMVIT-01',
  2700,
  3100,
  2295,
  true,
  true
),
(
  'b4444444-4444-4444-4444-444444444444',
  '77777777-7777-7777-7777-777777777777',
  '1 bottle',
  'NB-RADWOM-01',
  2900,
  3400,
  2465,
  true,
  true
),
(
  'b5555555-5555-5555-5555-555555555555',
  '88888888-8888-8888-8888-888888888888',
  '1 bottle',
  'NB-CALM-01',
  2500,
  2900,
  2125,
  true,
  true
);

-- Subscription plans
INSERT INTO public.subscription_plans (
  id, variant_id, interval_days, discount_percent, is_default
) VALUES
(
  'c1111111-1111-1111-1111-111111111111',
  'b1111111-1111-1111-1111-111111111111',
  30,
  15,
  true
),
(
  'c2222222-2222-2222-2222-222222222222',
  'b2222222-2222-2222-2222-222222222222',
  30,
  15,
  true
),
(
  'c3333333-3333-3333-3333-333333333333',
  'b3333333-3333-3333-3333-333333333333',
  30,
  15,
  true
),
(
  'c4444444-4444-4444-4444-444444444444',
  'b4444444-4444-4444-4444-444444444444',
  30,
  15,
  true
),
(
  'c5555555-5555-5555-5555-555555555555',
  'b5555555-5555-5555-5555-555555555555',
  30,
  15,
  true
);

-- Email templates
INSERT INTO public.email_templates (
  id, shop_id, trigger, subject, body_html, body_text, from_name, from_email, is_active
) VALUES
(
  'd1111111-1111-1111-1111-111111111111',
  '22222222-2222-2222-2222-222222222222',
  'order_confirmation',
  'Your Nava Bloom order #{{order_number}} is confirmed',
  '<h1>Thank you for your order, {{customer_name}}!</h1><p>Order #{{order_number}} is confirmed.</p><ul>{{#each items}}<li>{{product_name}} x{{quantity}} — ${{total}}</li>{{/each}}</ul><p>We’ll email tracking when your order ships.</p>',
  'Thank you for your order! Order #{{order_number}} is confirmed. We’ll email tracking when it ships.',
  'Nava Bloom',
  'hello@navabloom.com',
  true
),
(
  'd2222222-2222-2222-2222-222222222222',
  '22222222-2222-2222-2222-222222222222',
  'supplier_order',
  'Nava Bloom wholesale order #{{order_number}}',
  '<p>Hi Grandma''s Herbs team,</p><p>Please ship order #{{order_number}} for Nava Bloom to:</p><p>{{shipping_address}}</p><ul>{{#each items}}<li>{{supplier_name}} (ID: {{supplier_sku}}) x{{quantity}}</li>{{/each}}</ul><p>Please confirm receipt and provide tracking when shipped.</p>',
  'Please ship order #{{order_number}} for Nava Bloom to: {{shipping_address}}. Items: {{#each items}} {{supplier_name}} (ID: {{supplier_sku}}) x{{quantity}} {{/each}}. Please confirm receipt and provide tracking.',
  'Nava Bloom',
  'hello@navabloom.com',
  true
);

-- Organization-level provider configs (placeholder / test values).
-- Activate and replace with real Stripe + Resend credentials before enabling checkout.
INSERT INTO public.organization_provider_configs (organization_id, provider, environment, label, config, is_active)
VALUES (
  '11111111-1111-1111-1111-111111111111',
  'stripe',
  'test',
  'default',
  '{"secret_key":"sk_test_...","publishable_key":"pk_test_...","webhook_secret":"whsec_..."}'::jsonb,
  false
)
ON CONFLICT (organization_id, provider, environment, label) DO NOTHING;

INSERT INTO public.organization_provider_configs (organization_id, provider, environment, label, config, is_active)
VALUES (
  '11111111-1111-1111-1111-111111111111',
  'resend',
  'test',
  'default',
  '{"api_key":"re_...","from_email":"hello@navabloom.com","from_name":"Nava Bloom"}'::jsonb,
  false
)
ON CONFLICT (organization_id, provider, environment, label) DO NOTHING;

COMMIT;
