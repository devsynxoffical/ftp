# Meta Conversions API setup for lead generation and eCommerce

URL: https://www.funnelsthatprint.com/meta-conversions-api-setup
Last updated: 2026-12-01

Our **Meta Conversions API setup** sends conversion events from your server and CRM directly to Meta, alongside the browser pixel, so the ad algorithm sees the results that matter: qualified leads, booked calls, signed clients and purchases. In our lead generation accounts it recovered 31% more events than the pixel alone.

## What does a Meta Conversions API setup involve?

It connects your website and CRM to Meta's servers: events such as Lead, QualifiedLead, Schedule and Purchase are sent server-side with hashed email and phone, deduplicated against the pixel with a shared event ID, and checked for Event Match Quality. Ads can then optimize for real outcomes instead of form fills.

## Why the pixel alone is no longer enough

Browser privacy settings, ad blockers and short cookie lifetimes mean the pixel misses a large share of conversions. In our accounts, adding the Conversions API recovered 31% more events and cut cost per qualified lead 37% after 21 days of offline events. The terms are defined in [what is the Meta Conversions API](https://www.funnelsthatprint.com/glossary/conversions-api) and [what is the Meta pixel](https://www.funnelsthatprint.com/glossary/meta-pixel).

## What we set up

1. **The event ladder.** For lead generation: Lead, QualifiedLead, Schedule, Attended, Purchase. For eCommerce: ViewContent, AddToCart, InitiateCheckout, Purchase with value.
2. **Server-side sending** from your site, tag manager or CRM workflows.
3. **Deduplication** with a shared event ID so browser and server events are counted once.
4. **Customer information parameters**: hashed email and phone, click ID, IP and user agent, to push Event Match Quality above 8.
5. **Offline CRM events** for booked, attended and won deals.
6. **Google Enhanced Conversions** mirrored where Google Ads is used.

## Who needs it most

Any account where the valuable event happens after the form: [signed cases](https://www.funnelsthatprint.com/funnels-for/personal-injury-lawyers), [funded loans](https://www.funnelsthatprint.com/funnels-for/mortgage), [signed roofing contracts](https://www.funnelsthatprint.com/funnels-for/roofing), and [eCommerce purchases](https://www.funnelsthatprint.com/funnels-for/ecommerce) where value-based bidding needs accurate revenue. After setup, check whether ads are profitable with the [ROAS calculator](https://www.funnelsthatprint.com/tools/roas-calculator).

## What to expect after setup

Expect a learning period of about 14 days while Meta adjusts to the new signals. Cost per lead can rise slightly at first when the campaign optimizes for qualified leads instead of all leads; cost per signed client or purchase is the number that should fall. Platform choices that affect tracking are discussed in [GoHighLevel vs HubSpot](https://www.funnelsthatprint.com/compare/gohighlevel-vs-hubspot).

## Which events should a lead funnel send to Meta?

Most lead generation accounts send one event. Strong accounts send a ladder of events that mirrors the CRM pipeline, so Meta learns from booked and closed leads, not only form fills:

| Pipeline stage | Meta event | Sent from | Use as the optimization event? |
| --- | --- | --- | --- |
| Form submitted | Lead | Pixel and Conversions API, deduplicated | Only while volume builds |
| Budget and timeline confirmed | QualifiedLead (custom) | CRM workflow | Yes, once there are 50 or more a week |
| Call booked | Schedule | CRM workflow | The main target for most accounts |
| Call attended | Contact or a custom ShowedUp event | CRM workflow | Secondary signal |
| Contract signed or payment taken | Purchase with a value | CRM or payment processor | Yes, for value-based bidding at scale |

The stages come from your [sales pipeline](https://www.funnelsthatprint.com/glossary/crm-pipeline), which is why we build the tracking together with the [GoHighLevel CRM](https://www.funnelsthatprint.com/crm-automation) setup.

## How do you set up the Meta Conversions API, step by step?

1. **Capture the click and browser IDs at opt-in.** Hidden form fields read the _fbc and _fbp cookies and the landing URL, and store them on the contact in your CRM.
2. **Create an access token and note the dataset ID** in Meta Events Manager. These are the two credentials the connection needs.
3. **Send the Lead event from both the Pixel and the server with one shared event ID,** so Meta keeps one and discards the duplicate.
4. **Send later events from pipeline stage changes.** When a contact moves to booked, a CRM workflow sends a Schedule event with the hashed email, phone, name, fbc and fbp.
5. **Check every event in Test Events, then switch the optimization event.** Once you have 50 or more Schedule events in seven days, change the campaign from Lead to Schedule and expect a learning period.

## How do you raise Event Match Quality above 8?

Event Match Quality is Meta's 1 to 10 score for how well your server events match real accounts. What moves it:

1. **Hashed email:** the baseline.
2. **Hashed phone number in international format:** the biggest single lift for lead generation.
3. **fbc and fbp:** the click and browser IDs that tie the event to the ad.
4. **Hashed first name, last name, city, state, zip and country:** each adds a little.
5. **IP address and user agent** from the original submission, where you have them.

Normalize before hashing: lowercase and trim emails, and strip spaces and punctuation from phone numbers. A badly formatted phone hash matches nothing.

## Which mistakes break Conversions API tracking?

- **No deduplication.** The Pixel and the server both send Lead without a shared event ID, so leads are counted twice.
- **Sending events late.** The event time should be the time of the action. Events older than seven days are dropped for attribution.
- **Hashing twice, or not at all.** Both fail without an error message.
- **Optimizing for Schedule too early.** Under 50 events a week keeps the ad set stuck in learning.
- **Losing fbc on multi-step funnels.** If the quiz and the booking page are on different subdomains, pass the click ID in the URL.
- **No consent handling** in regions that require it.
- **No value on Purchase events,** which blocks value-based bidding. That is how [our $847K low-ticket funnel](https://www.funnelsthatprint.com/scalelowticket) scaled.

The browser side is explained in our [Meta Pixel](https://www.funnelsthatprint.com/glossary/meta-pixel) guide.

## Published results

- +31%: Events recovered vs pixel only (https://www.funnelsthatprint.com/compare/meta-pixel-vs-conversions-api)
- 19.09x: ROAS on a signed-case optimized MVA campaign (https://www.funnelsthatprint.com/case-studies/mva-388k-revenue-on-20k-ad-spend)
- $280 → $112: Cost per booked call with offline events (https://www.funnelsthatprint.com/milliondollarcasestudy)
- $2.3M: Shopify sales at 11.6x ROAS (https://www.funnelsthatprint.com/case-studies/shopify-store-2-3m-in-sales-at-11-6x-roas)

## Frequently asked questions

### Do I still need the Meta pixel with the Conversions API?

Yes. Meta recommends running both: the pixel captures browser events in real time, the Conversions API sends the same events from the server plus events that never happen in a browser, such as a signed contract. A shared event ID deduplicates them so nothing is counted twice.

### What is Event Match Quality?

Event Match Quality is Meta's score, from 0 to 10, for how well an event can be matched to a Meta account, based on the customer information sent with it. Hashed email, phone, click ID and IP raise it. We aim for 8 or higher, which improves attribution and optimization.

### Can my CRM send events to Meta?

Yes. GoHighLevel workflows can send pipeline stage changes, such as qualified, booked, attended and won, to Meta as server events through a webhook or native integration. HubSpot and other CRMs can do the same through integrations or a server-side tag manager.

### How long until results improve?

Allow about 14 days of learning after the new events start flowing, longer at low volume. In our lead generation accounts, cost per qualified lead fell 37% after 21 days of offline events, but the first week can look worse as the campaign re-optimizes.

### Is the Conversions API privacy compliant?

Customer data is hashed before it is sent, and only data the customer provided and consented to sharing should be used. You still need a privacy policy covering advertising measurement, and consent rules in your region apply. We set it up to send the minimum data needed.

### What is a good Event Match Quality score for lead generation?

Aim for 8 or higher on the event you optimize for. Scores below 6 usually mean only an email hash is being sent. Adding the hashed phone number, first and last name, city and zip, plus the fbc and fbp IDs, typically moves a lead generation account from the 5 to 6 range into the 8 to 9 range.

## Next step

Book a call: https://www.funnelsthatprint.com/book-a-call · Pricing: https://www.funnelsthatprint.com/pricing
