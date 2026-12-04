# Meta Pixel: what it is and how it tracks your funnel

URL: https://www.funnelsthatprint.com/glossary/meta-pixel
Last updated: 2026-12-01

The **Meta Pixel**, formerly the Facebook Pixel, is a small piece of JavaScript placed on your website that reports what visitors do, such as viewing a page, submitting a lead form or buying, back to Meta. Those events power ad reporting, optimization and retargeting audiences.

## What is the Meta Pixel?

The Meta Pixel is browser-based tracking code from Meta that fires events when visitors take actions on your site, such as PageView, Lead, Schedule and Purchase. Meta uses those events to report ad results, optimize campaigns toward people likely to convert, and build retargeting and lookalike audiences.

## How the Meta Pixel works

1. The base code loads on every page and records a PageView.
2. Standard events fire on key actions: Lead on the thank-you page, Schedule after a booking, Purchase after checkout.
3. Each event is matched to a Meta user where possible and attributed to the ad they saw or clicked.
4. Campaigns optimized for an event, such as Lead, use that data to find similar people.

Because the Pixel runs in the browser, ad blockers and privacy settings stop some events from reaching Meta. That gap is why it is paired with the [Conversions API](https://www.funnelsthatprint.com/glossary/conversions-api).

## Standard events for a lead funnel

| Event | Fires when |
| --- | --- |
| PageView | Any page loads |
| ViewContent | Key page, such as a VSL page, loads |
| Lead | Form or quiz is submitted |
| Schedule | A call is booked |
| Purchase | Payment completes |

Track the same events in your [funnel KPI dashboard](https://www.funnelsthatprint.com/templates/funnel-kpi-dashboard) so platform and CRM numbers can be compared.

## Example from our builds

The Pixel alone undercounts. On funnels where we added Conversions API alongside it, Meta recorded **31% more conversion events**. Clean Pixel and CAPI events are part of how lead funnels such as [8,810 MVA leads at $7.61](https://www.funnelsthatprint.com/case-studies/mva-8810-leads-at-7-61-cpl) and [537 roofing leads at $4.27](https://www.funnelsthatprint.com/case-studies/roofing-537-leads-at-4-27-cpl) kept a low [cost per lead](https://www.funnelsthatprint.com/glossary/cost-per-lead) at volume.

## Common mistakes

- **Lead firing on page load.** Put the Lead event on the thank-you page or form submit, not the landing page.
- **Duplicate pixels.** Two base codes or a plugin plus a manual install double-count events.
- **Optimizing on the wrong event.** A PageView campaign brings viewers, not leads.
- **Pixel only.** Without server events and CRM outcomes, Meta optimizes for cheap form fills.

We install and test Pixel and CAPI together in our [Meta Conversions API setup](https://www.funnelsthatprint.com/meta-conversions-api-setup) service.

## Related terms

The Meta Pixel is the browser half of tracking; the [Conversions API](https://www.funnelsthatprint.com/glossary/conversions-api) is the server half. Both feed the [cost per lead](https://www.funnelsthatprint.com/glossary/cost-per-lead) you see in Ads Manager, and both should track every key step of your [sales funnel](https://www.funnelsthatprint.com/glossary/sales-funnel).

## How do you install the Meta Pixel?

1. **Create the Pixel** in Meta Events Manager. Meta now calls it a dataset.
2. **Add the base code** to the head of every page of your site and funnel, or connect it through your site platform's built-in integration.
3. **Add events** for the actions that matter: Lead on the thank-you page or form submit, Schedule after a booking, Purchase after checkout.
4. **Test** with the Test Events tool in Events Manager before you spend on ads.
5. **Add the Conversions API** so the same events are also sent from your server or CRM, with a shared event ID to remove duplicates.

If you want this installed and checked for you, see our [Meta Conversions API setup](https://www.funnelsthatprint.com/meta-conversions-api-setup) service.

## Meta Pixel vs Conversions API

|  | Meta Pixel | Conversions API |
| --- | --- | --- |
| Where it runs | In the visitor's browser | On your server or in your CRM |
| Blocked by browsers and ad blockers | Sometimes | No |
| Can send events days later | No | Yes, such as a booked or closed deal |
| Setup | Code on the page | A server or CRM connection |

Use both. The longer comparison is in [Meta Pixel vs Conversions API](https://www.funnelsthatprint.com/compare/meta-pixel-vs-conversions-api).

## Published results

- 31%: More events recorded with CAPI added (https://www.funnelsthatprint.com/meta-conversions-api-setup)
- 8,810: MVA leads at $7.61 (https://www.funnelsthatprint.com/case-studies/mva-8810-leads-at-7-61-cpl)
- $4.27: Cost per lead on 537 roofing leads (https://www.funnelsthatprint.com/case-studies/roofing-537-leads-at-4-27-cpl)

## Frequently asked questions

### Is the Meta Pixel the same as the Facebook Pixel?

Yes. Meta renamed the Facebook Pixel to the Meta Pixel after the company rebrand. It is the same tracking code and works across Facebook, Instagram and the rest of Meta's ad network. Older guides and plugins still use the Facebook Pixel name, but the setup is the same.

### Where should the Meta Pixel be installed?

The base code goes in the head of every page on your funnel, including checkout and thank-you pages. Event codes go where the action happens: Lead on form submit or thank-you page, Schedule after booking, Purchase after payment. Most funnel builders have a field for the Pixel ID.

### Why does my Meta Pixel show fewer leads than my CRM?

Browsers block some events, people close the page before it loads, and attribution windows differ. A gap is normal with the Pixel alone. Adding Conversions API, with deduplication, closes much of it; we saw 31% more events recorded after adding server-side tracking.

### Can one Meta Pixel be used on several websites?

Technically yes, but separate pixels or datasets per business are cleaner for reporting and audiences. For agencies, each client should have their own Pixel inside their own ad account, so data and ownership stay with the client if the relationship ends.

### How do I test if the Meta Pixel works?

Use the Test Events tool in Meta Events Manager or the Meta Pixel Helper browser extension, then complete your funnel yourself. Check that each event fires once, on the right page, with the right parameters, and that browser and server events are deduplicated.

### Is the Meta Pixel free?

Yes. Meta does not charge for the Pixel or for the Conversions API. You create it in Events Manager inside your Meta business account and add the code to your site. The real costs are the time to install and maintain it, or a developer or agency if you have it set up for you.

### Does the Meta Pixel still work after iOS privacy changes?

It still works, but it sees less. Browser tracking protections, ad blockers and consent choices stop some events from reaching Meta. That is why we pair the Pixel with the Conversions API, which sends the same events from your server or CRM. On funnels where we added it, Meta recorded 31% more conversion events.

## Next step

Book a call: https://www.funnelsthatprint.com/book-a-call · Pricing: https://www.funnelsthatprint.com/pricing
