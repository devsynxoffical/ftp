# What is Conversions API? Definition and how it works

URL: https://www.funnelsthatprint.com/glossary/conversions-api
Last updated: 2026-11-12

**What is Conversions API**? Meta's Conversions API, usually called CAPI, is a server-to-server connection that sends conversion events, such as leads, booked calls and purchases, from your website server or CRM directly to Meta. It does not depend on the visitor's browser, so it records events the browser-based Pixel misses.

## What is Conversions API?

Conversions API is Meta's server-side tracking method. Instead of relying only on browser code, your server or CRM sends events like Lead, Schedule and Purchase straight to Meta with matching customer data. It recovers events lost to ad blockers and browser privacy limits and lets you send offline outcomes such as booked calls.

## How Conversions API works

1. A visitor converts on your funnel, and the [Meta Pixel](https://www.funnelsthatprint.com/glossary/meta-pixel) fires a browser event.
2. Your server or CRM sends the same event to Meta through the API, with hashed customer details such as email and phone.
3. Both events carry the same event ID, so Meta deduplicates them and counts the conversion once.
4. Later outcomes, such as a booked call or closed sale in the [CRM pipeline](https://www.funnelsthatprint.com/glossary/crm-pipeline), are sent as additional events.
5. Meta uses the fuller data to report results and optimize delivery toward people likely to convert.

## Conversion API, Conversions API or CAPI?

They are the same thing. Meta's official name is **Conversions API**, usually shortened to **CAPI**. People often search for "conversion API" or "Facebook Conversion API"; both refer to the same server-side connection, which works for Facebook and Instagram ads alike.

Other ad platforms have their own server-side versions under different names:

- **Meta:** Conversions API (CAPI), paired with the [Meta Pixel](https://www.funnelsthatprint.com/glossary/meta-pixel).
- **TikTok:** Events API, paired with the TikTok Pixel.
- **Google Ads:** enhanced conversions and offline conversion imports.
- **LinkedIn:** Conversions API, paired with the Insight Tag.

The idea is the same everywhere: send the conversion from your server or CRM, with hashed customer details, so the platform can match it to the ad. Our [Conversions API setup](https://www.funnelsthatprint.com/meta-conversions-api-setup) service covers Meta.

## Pixel vs Conversions API

|  | Meta Pixel | Conversions API |
| --- | --- | --- |
| Runs in | Visitor's browser | Your server or CRM |
| Affected by ad blockers | Yes | No |
| Offline events (calls, sales) | No | Yes |
| Setup effort | Low | Moderate |

Use both together, with deduplication, rather than choosing one.

## Example: 31% more events recovered

On funnels where we added Conversions API alongside the Pixel, Meta recorded **31% more conversion events** than with the Pixel alone. Just as important, sending booked calls and closed deals lets the campaign optimize for buyers instead of form fillers, which is how lead funnels keep a low [cost per lead](https://www.funnelsthatprint.com/glossary/cost-per-lead) while lead quality rises.

The step-by-step setup is in our [Conversions API setup guide](https://www.funnelsthatprint.com/meta-conversions-api-setup).

## Common mistakes

- **No deduplication.** Without a shared event ID, every conversion counts twice.
- **Weak customer matching.** Sending events without hashed email or phone lowers match quality.
- **Sending only the Lead event.** The value comes from sending deeper events such as Schedule and Purchase.
- **Never checking Events Manager.** Match quality and duplicate warnings show problems quickly.

We configure Pixel, CAPI and CRM events together in our [Meta Conversions API setup](https://www.funnelsthatprint.com/meta-conversions-api-setup) service.

## Related terms

Conversions API works alongside the [Meta Pixel](https://www.funnelsthatprint.com/glossary/meta-pixel), reads outcomes from your [CRM pipeline](https://www.funnelsthatprint.com/glossary/crm-pipeline) and directly affects [cost per lead](https://www.funnelsthatprint.com/glossary/cost-per-lead) by improving what Meta optimizes for.

## Published results

- 31%: More conversion events recorded with CAPI (https://www.funnelsthatprint.com/meta-conversions-api-setup)
- $4.38: Cost per lead across 6,275 MVA leads (https://www.funnelsthatprint.com/case-studies/mva-6275-leads-at-4-38-cpl)
- $6.72: Cost per lead across 1,890 agency leads (https://www.funnelsthatprint.com/case-studies/agency-1890-leads-at-6-72-cpl)

## Frequently asked questions

### Can I send purchase events to Conversions API from my CRM?

Yes, and for lead generation it is the main reason to use it. When a contact moves to booked, qualified or won in your CRM, a workflow sends the matching event to Meta with hashed email and phone and the time it happened. Meta calls this setup Conversions API for CRM. The algorithm then learns which leads turn into customers.

### Do I still need the Meta Pixel if I use Conversions API?

Yes. Meta recommends running both, and we do too. The Pixel captures browser behavior such as page views quickly, while Conversions API fills the gaps and adds offline events. With a shared event ID on both, Meta deduplicates them and counts each conversion once.

### Which events should I send through Conversions API?

For lead generation, send Lead when the form is submitted, Schedule when a call is booked, and Purchase or a custom event when a deal closes, with the deal value. For eCommerce, send the full checkout path. Deeper events help Meta find people who buy, not just people who fill in forms.

### Is Conversions API hard to set up?

It ranges from simple to technical. Platforms like Shopify and GoHighLevel offer built-in connections for common events. Custom funnels, CRM stage events and deduplication need more work, often through a server-side tag manager or webhooks. Testing in Events Manager before relying on the data is essential.

### Does Conversions API lower cost per lead?

It can, indirectly. More complete data gives Meta more signals to optimize on, which often stabilizes performance. The bigger gain comes from sending booked calls and sales, so Meta targets people who become customers. Lead cost may stay similar while cost per booked call or sale falls.

### Is Conversions API compliant with privacy rules?

It can be, when customer data is hashed before sending, your privacy policy discloses the tracking, and consent rules for your region are respected. It does not bypass a visitor's choices; it changes where events are sent from. Review your consent setup with your legal adviser.

## Next step

Book a call: https://www.funnelsthatprint.com/book-a-call · Pricing: https://www.funnelsthatprint.com/pricing
