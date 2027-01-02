# Nava Bloom Unit Economics v1

**Date:** 2027-01-01  
**Currency:** USD  
**Assumptions:** Single-item retail order, $4.50 shipping cost, 2.9% + $0.00 Stripe payment fee

---

## Gross margins

| Product | Retail | Wholesale | Retail Margin | Sub Price | Sub Margin |
|---|---:|---:|---:|---:|---:|
| Harmony | $28.00 | $10.00 | 64.3% | $23.80 | 58.0% |
| Daily Balance | $28.00 | $10.67 | 61.9% | $23.80 | 55.2% |
| Feminine Vitality | $27.00 | $10.67 | 60.5% | $22.95 | 53.5% |
| Radiant Woman | $29.00 | $13.77 | 52.5% | $24.65 | 44.1% |
| Calm & Clear | $25.00 | $10.96 | 56.2% | $21.25 | 48.4% |
| **Average** | — | — | **59.1%** | — | **51.8%** |

---

## Contribution per single-bottle order

| Product | Revenue | Wholesale | Shipping | Payment Fee | Contribution |
|---|---:|---:|---:|---:|---:|
| Harmony | $28.00 | $10.00 | $4.50 | $0.81 | **$12.69** |
| Daily Balance | $28.00 | $10.67 | $4.50 | $0.81 | **$12.02** |
| Feminine Vitality | $27.00 | $10.67 | $4.50 | $0.78 | **$11.05** |
| Radiant Woman | $29.00 | $13.77 | $4.50 | $0.84 | **$9.89** |
| Calm & Clear | $25.00 | $10.96 | $4.50 | $0.73 | **$8.81** |

**Average contribution per bottle:** ~$10.89

---

## CAC targets

For profitability on first order:
- Blended CAC should stay **under $25–35**
- If subscription mix is high, CAC can stretch to **$40–55** because subscription LTV is higher

For a 30-day subscription recovery:
- Harmony subscription contribution: $23.80 − $10.00 − $0.69 = $13.11
- Average subscription contribution: ~$10.50
- Target: recover CAC within 2–4 subscription cycles (2–4 months)

---

## Revenue targets

### Ryan Daniel Moran model
- 5 products × 25 units/day × $28 avg × 365 days = **$1,277,500/year**

### First 90-day MVP
- Target: 125 customers at $28 AOV = **$3,500 revenue**
- This is roughly 1.4 orders/day across the catalog
- Break-even ad spend: ~$1,250–1,750 if CAC is under $25–35

---

## Subscription economics

| Product | Sub Price | Wholesale | Payment Fee | Sub Contribution |
|---|---:|---:|---:|---:|
| Harmony | $23.80 | $10.00 | $0.69 | **$13.11** |
| Daily Balance | $23.80 | $10.67 | $0.69 | **$12.44** |
| Feminine Vitality | $22.95 | $10.67 | $0.67 | **$11.61** |
| Radiant Woman | $24.65 | $13.77 | $0.71 | **$10.17** |
| Calm & Clear | $21.25 | $10.96 | $0.62 | **$9.67** |

**30-day default interval:** Customer billed monthly, timed to when they run out. Each bottle is 30 servings at 2 capsules daily.
- Annual subscription revenue per subscriber: ~12 × $23.80 = $285.60
- Annual contribution per subscriber: ~12 × $11.50 = $138.00

---

## Key levers

1. **Increase subscription mix** — improves LTV and payback period
2. **Bundle 2–3 bottles** — spreads shipping cost across higher AOV
3. **Reduce wholesale cost** — negotiate better pricing at higher volume
4. **Keep CAC under $35** — essential for first-order profitability
5. **Retention above 70%** after first 90 days — target for subscription viability

---

## Open items

- [ ] Confirm actual shipping cost with fulfillment setup
- [ ] Confirm payment processor rate (Stripe standard is 2.9% + $0.30)
- [ ] Confirm subscription conversion rate assumption
- [ ] Add packaging, labeling, and COGS overhead when known
- [ ] Model multi-bottle bundles and subscription-first pricing
