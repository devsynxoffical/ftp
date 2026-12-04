# ROAS calculator with break-even ROAS and profit

URL: https://www.funnelsthatprint.com/tools/roas-calculator
Last updated: 2026-11-09

This **ROAS calculator** gives you return on ad spend, then answers the question ROAS alone cannot: are you making money? Add your gross margin and it returns break-even ROAS and profit after ad spend, so a 3x that loses money and a 2x that prints are no longer confused.

## How do you calculate ROAS?

ROAS is revenue attributed to ads divided by ad spend. $42,000 of revenue on $10,000 of spend is a 4.2x ROAS. Break-even ROAS is 1 divided by gross margin, so a 40% margin needs 2.5x to cover ad spend. Above that line, every extra dollar of spend returns profit.

## How to use the calculator

1. **Ad spend:** the total for the period across the campaigns you are judging.
2. **Revenue attributed to the ads:** from your store, CRM or ad platform. If you rely on platform reporting, make sure [Conversions API](https://www.funnelsthatprint.com/meta-conversions-api-setup) tracking is in place, since browser-only pixels miss sales.
3. **Gross margin:** revenue minus product, fulfillment, shipping and payment costs, as a percentage.

## Worked example with the default numbers

The calculator opens with $10,000 of ad spend, $42,000 of attributed revenue and a 40% gross margin:

- ROAS: $42,000 ÷ $10,000 = **4.2x**, or 420%.
- Gross profit from ad revenue: $42,000 × 40% = $16,800.
- Profit after ad spend: $16,800 − $10,000 = **$6,800**.
- Break-even ROAS: 1 ÷ 40% = 2.5x.

Change the margin to 25% and the same 4.2x ROAS leaves only $500 of profit, because break-even rises to 4x. Margin decides how much ROAS you need.

## Break-even ROAS formula and table

**Break-even ROAS = 1 ÷ gross margin.** At that ROAS, the gross profit from ad revenue exactly pays for the ads. To build in a profit target, use **target ROAS = 1 ÷ (gross margin − target profit margin)**, with both as decimals.

| Gross margin | Break-even ROAS | ROAS for 10% profit | ROAS for 20% profit |
| --- | --- | --- | --- |
| 25% | 4x | 6.67x | 20x |
| 30% | 3.33x | 5x | 10x |
| 40% | 2.5x | 3.33x | 5x |
| 50% | 2x | 2.5x | 3.33x |
| 60% | 1.67x | 2x | 2.5x |
| 70% | 1.43x | 1.67x | 2x |
| 80% | 1.25x | 1.43x | 1.67x |

Gross margin here means revenue minus product, shipping, fulfillment, payment fees and returns. Leave ad spend out, because the formula already accounts for it. The calculator above works as a break-even ROAS calculator: enter only your margin and read the break-even line.

## How to read the results

Compare your ROAS with break-even ROAS, not with someone else's ROAS. If you are above break-even, you can usually scale spend and accept some ROAS decline. If you are below it, check attribution first, then the offer: an [order bump](https://www.funnelsthatprint.com/glossary/order-bump) or upsell raises revenue per buyer without raising ad cost, which is how low-ticket funnels like our [$847K front end](https://www.funnelsthatprint.com/scalelowticket) recovered 112% of ad spend on day zero.

## What is a good ROAS?

A good ROAS is any ROAS above your break-even ROAS, with enough room left for the profit you want. There is no single number that is good for every business, because the same 3x is profitable at a 50% margin (break-even 2x) and loses money at a 25% margin (break-even 4x).

- **Find your floor:** 1 ÷ gross margin. Below it, every sale from ads loses money.
- **Set your target:** 1 ÷ (gross margin − target profit margin), from the table above.
- **Judge the trend, not one day:** compare a week or more of spend, because attribution lags and a single day can swing either way.

A commonly quoted target is 4x. That only breaks even at a 25% margin, yet it is comfortably profitable at 50%, which is why your margin matters more than any rule of thumb. Use the calculator with your own margin, then compare with the category medians below.

## eCommerce ROAS benchmarks by category

Medians and ranges from the eCommerce and low-ticket campaigns in our case studies, recalculated each time a case is added:

| Category | Median ROAS | Range | Based on |
| --- | --- | --- | --- |
| [Shopify and DTC](https://www.funnelsthatprint.com/case-studies/shopify-dtc-ecommerce) | 4.2x | 2.06x to 11.6x | 91 campaigns |
| [Beauty and skincare](https://www.funnelsthatprint.com/case-studies/beauty-skincare-ecommerce) | 4.39x | 4.2x to 5.4x | 10 campaigns |
| [Fashion and apparel](https://www.funnelsthatprint.com/case-studies/fashion-apparel-ecommerce) | 4.41x | 3.56x to 5.49x | 7 campaigns |
| [Supplements and fitness](https://www.funnelsthatprint.com/case-studies/supplements-fitness-ecommerce) | 4.29x | 3.61x to 4.8x | 12 campaigns |
| [Low-ticket offers](https://www.funnelsthatprint.com/case-studies/low-ticket-funnels) | 5.22x | 2.53x to 63.98x | 8 campaigns |

Lead generation and coaching numbers run higher because one deal is worth thousands: $388,000 of MVA revenue at 19.09x and $115,500 of coaching revenue at 52x. Low-ticket front ends are judged differently, because the goal is to self-liquidate, not profit up front. See the [eCommerce case studies](https://www.funnelsthatprint.com/case-ecom) for every campaign.

## What to fix when ROAS is bad

- **Tracking gaps:** server-side events through [Meta CAPI](https://www.funnelsthatprint.com/meta-conversions-api-setup) recovered 31% more events for our clients.
- **Low revenue per buyer:** add bumps and upsells with a [funnel rebuild](https://www.funnelsthatprint.com/funnel-builder).
- **Weak conversion:** rewrite the page with the [funnel copy template](https://www.funnelsthatprint.com/templates/funnel-copy-template).

## Published results

- 4.2x: ROAS on $449,221 of Shopify sales in 49 days (https://www.funnelsthatprint.com/case-studies/shopify-store-449k-in-49-days-at-4-2x-roas)
- 11.6x: ROAS on $2.3M of Shopify sales (https://www.funnelsthatprint.com/case-studies/shopify-store-2-3m-in-sales-at-11-6x-roas)
- 19.09x: ROAS on $20,324 of MVA ad spend (https://www.funnelsthatprint.com/case-studies/mva-388k-revenue-on-20k-ad-spend)
- 3.65x: Low-ticket funnel: $69,652 in 8 days (https://www.funnelsthatprint.com/case-studies/low-ticket-funnel-69652-in-8-days-at-3-65x)

## Frequently asked questions

### How do I calculate break-even ROAS?

Divide 1 by your gross margin as a decimal. A 40% margin gives a break-even ROAS of 2.5x, a 25% margin needs 4x and a 60% margin needs about 1.67x. Below break-even, every sale from ads loses money after product costs, so fix margin, average order value or conversion before adding budget.

### What is a good ROAS?

A good ROAS is one above your break-even ROAS with room to scale. For a 40% margin business that means comfortably above 2.5x. For a 70% margin service, anything above about 1.4x covers spend. Our Shopify clients commonly run 4.2x to 5.1x, but their margins set what that means in profit.

### What is the difference between ROAS and ROI?

ROAS divides revenue by ad spend only. ROI divides profit by total investment, including product cost, staff, software and the funnel build. ROAS is faster to measure and good for daily decisions, while ROI tells you whether the whole acquisition system makes money. This calculator bridges them with profit after ad spend.

### Why does my ad platform ROAS differ from my store?

Platforms use their own attribution windows and lose events to browser privacy settings and ad blockers. Your store counts every order but cannot tell which ad caused it. Server-side tracking narrows the gap. Use store revenue for profit decisions and platform ROAS to compare campaigns against each other.

### Should I include returning customer revenue?

Only if the ads drove that return purchase. For a clean read, calculate ROAS on new-customer revenue and track repeat revenue separately as lifetime value. Mixing them makes prospecting look better than it is and can hide a front end that is quietly losing money on every new buyer.

### Can ROAS be too high?

Yes, in practice. A very high ROAS on small spend often means you are under-spending and leaving profitable buyers to competitors. If you sit far above break-even, raise budget in steps of 20 to 30% and watch whether profit after ad spend keeps climbing, even as ROAS drifts down.

## Next step

Book a call: https://www.funnelsthatprint.com/book-a-call · Pricing: https://www.funnelsthatprint.com/pricing
