# Nava Bloom Email Flows v1

**Brand:** Nava Bloom  
**Voice:** Warm, informed, trustworthy. No hype. No cure claims.  
**Compliance guard:** All health claims use structure/function language. Every email includes DSHEA disclaimer in footer.

---

## Global email footer

```
–––
These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.

If you are pregnant, nursing, taking medication, or have a medical condition, consult your healthcare provider before use.

Nava Bloom / Everyday Herbal, LLC
[Address to be added in Phase 2]

Questions? Reply to this email or write hello@navabloom.com.
Unsubscribe: {{unsubscribe_url}}
```

---

## 1. Welcome series

### Email 1 — Welcome (send immediately after signup)
**Subject:** Welcome to Nava Bloom

```
Hi {{customer_name}},

Welcome to Nava Bloom — botanical support for hormonal balance through every season.

You joined a community of women who want clean, transparent formulas without the noise.

Over the next week, we’ll share:
- Why we started Nava Bloom
- How our formulas are made
- Simple ways to support your hormonal rhythm

In the meantime, take a look at our formulas:
{{shop_url}}

With warmth,
The Nava Bloom team
```

### Email 2 — Why hormonal balance matters (day 2)
**Subject:** The quiet shift most women feel

```
Hi {{customer_name}},

Hormonal changes don’t announce themselves. They show up as tired mornings, restless nights, mood swings, and cycles that don’t feel like your own.

Our formulas are built around herbs traditionally used to support women through these shifts — especially perimenopause and menopause — without overpromising.

We believe small, consistent support beats dramatic claims.

Learn more: {{shop_url}}
```

### Email 3 — Gateway product spotlight: Harmony (day 4)
**Subject:** Meet Harmony — for the transition years

```
Hi {{customer_name}},

Harmony is our most-requested formula. It’s a grounding blend of botanicals traditionally used to support women through the menopause and perimenopause transition.

- 30 servings
- $28.00 / bottle
- $23.80 with subscription (15% off)

{{product_url:harmony}}

Traditionally used to support hormonal comfort during menopause.*
```

### Email 4 — Trust + proof (day 7)
**Subject:** What “clean” means to us

```
Hi {{customer_name}},

We don’t hide behind proprietary blends or vague labels. Every Nava Bloom formula lists what’s inside, why it’s there, and how it was traditionally used.

Made in the USA.
Whole-herb capsules, no unnecessary fillers.
Sourced through a trusted herbal supplier in Utah.

See the line: {{shop_url}}
```

### Email 5 — First-order offer (day 10)
**Subject:** A welcome gift: 15% off your first order

```
Hi {{customer_name}},

We’d love for you to try Nava Bloom.

Use code WELCOME15 for 15% off your first order. Valid for the next 7 days.

{{shop_url}}

Code: WELCOME15
```

---

## 2. Abandoned cart

### Email 1 — 1 hour
**Subject:** Did something get in the way?

```
Hi {{customer_name}},

You left a few items in your cart. If you have questions about Nava Bloom, just reply — we read every email.

Complete your order: {{cart_url}}
```

### Email 2 — 24 hours
**Subject:** Your cart is still waiting

```
Hi {{customer_name}},

Still thinking it over? Here’s what’s saved:
{{#each items}}
- {{product_name}} — ${{price}}
{{/each}}

If you’re unsure which formula fits you, reply and tell us what you’re navigating. We’ll point you in the right direction.

{{cart_url}}
```

### Email 3 — 72 hours + discount
**Subject:** Last chance: 10% off your saved cart

```
Hi {{customer_name}},

We’re holding your cart for one more day. Use code COME BACK10 for 10% off.

{{cart_url}}

Code: COMEBACK10
```

---

## 3. Post-purchase cross-sell

### Email 1 — 7 days after order
**Subject:** How are you feeling about your first bottle?

```
Hi {{customer_name}},

Thanks for trying Nava Bloom. A few customers pair their first formula with Calm & Clear for steadier days and better sleep support.

Add it to your routine: {{product_url:calm-and-clear}}

Bundle offer: Add Calm & Clear to your next order and save 10% with code PAIR10.
```

### Email 2 — 14 days after order
**Subject:** Thinking about subscribing?

```
Hi {{customer_name}},

A single bottle is a great start. A subscription keeps the support consistent — and saves you 15% every 30 days.

Pause, skip, or cancel anytime.

Set up your subscription: {{subscription_url}}
```

---

## 4. Replenishment reminders

### Email 1 — 25 days after order
**Subject:** Running low?

```
Hi {{customer_name}},

It’s been about 3.5 weeks since your last Nava Bloom order. If you’ve been taking your formula daily, you may be running low.

Reorder now: {{reorder_url}}
```

### Email 2 — 28 days after order
**Subject:** Don’t miss a dose

```
Hi {{customer_name}},

A subscription makes it easy — 15% off, delivered every 30 days, with the freedom to pause or skip.

Subscribe: {{subscription_url}}
```

---

## 5. Win-back (on cancellation)

### Email 1 — Immediate cancellation
**Subject:** We’re sorry to see you go

```
Hi {{customer_name}},

Your subscription has been cancelled. We’d love to understand why — it helps us improve.

{{cancellation_survey_url}}

If you ever want to come back, we’re here.
```

### Email 2 — 3 days later
**Subject:** 20% off if you reactivate

```
Hi {{customer_name}},

We’re offering 20% off your next two subscription orders if you reactivate within the next 7 days.

Reactivate: {{reactivate_url}}

Code: COMEBACK20
```

---

## 6. Order confirmation

**Subject:** Your Nava Bloom order #{{order_number}} is confirmed

```
Hi {{customer_name}},

Thank you for your order.

Order #{{order_number}}
{{#each items}}
{{product_name}} x{{quantity}} — ${{total}}
{{/each}}

Subtotal: ${{subtotal}}
Shipping: ${{shipping}}
Tax: ${{tax}}
Total: ${{total}}

We’ll email tracking information when your order ships.

View order: {{order_url}}
```

---

## 7. Shipping notification

**Subject:** Your Nava Bloom order has shipped

```
Hi {{customer_name}},

Your order #{{order_number}} is on its way.

Tracking number: {{tracking_number}}
Track: {{tracking_url}}

Items shipped:
{{#each items}}
{{product_name}} x{{quantity}}
{{/each}}
```

---

## 8. Supplier order email (internal)

**To:** orders@grandmasherbs.com  
**Subject:** Nava Bloom wholesale order #{{order_number}}

```
Hi Grandma's Herbs team,

Please ship the following wholesale order for Nava Bloom:

Order #{{order_number}}
Ship to:
{{shipping_address}}

Items:
{{#each items}}
- {{supplier_name}} (ID: {{supplier_sku}}) — Qty: {{quantity}}
{{/each}}

Please confirm receipt and provide tracking when shipped.

Thank you,
Nava Bloom / Everyday Herbal
```

---

## Implementation notes

- All variables use Mustache/Handlebars syntax `{{variable}}`.
- Delayed emails require a background job/queue (Supabase cron or external).
- Abandoned cart requires cart token persistence linked to email.
- Cancellation survey can be a simple form or reply-to mechanism.
- Legal must review all copy before these go live.
