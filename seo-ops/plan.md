# SEO recovery plan: funnelsthatprint.com (Day 0, 23 Dec 2026)

Data: Google Search Console, 23 Sep to 21 Dec 2026 (seo-ops/data/), and the built site (seo-ops/pages.csv). Nothing on the noindex, merge, 410 or redirect lists is applied until the owner approves it.

## Where the site stands

- 90 days: 11 clicks, 3,450 impressions, average position 57.9. USA 2,032 impressions, Australia 326, UK 277, Canada 181.
- 439 built pages: 224 indexable, 215 already noindex (individual case studies). The sitemap lists exactly the 224 indexable pages: no noindex page and no redirect is in it.
- No broken internal links and no internal links to redirected URLs.
- Every indexable page with a main keyword has a unique keyword (no two pages share one).

## Template overlap (share of a page's text repeated on other pages of its group)

| Group | Pages | Over 40% shared | Under 600 unique words | Average shared |
|---|---|---|---|---|
| /ai-answering-service/ (countries and cities) | 20 | 19 | 4 | 52% |
| /funnels-for/ (industries) | 22 | 16 | 0 | 46% |
| /answering-service/ | 2 | 2 | 0 | 42% |
| /ai-receptionist/ | 4 | 1 | 0 | 41% |
| Indexable individual case studies | 40 | 9 | 40 | 35% |
| Case study hubs | 15 | 0 | 7 | 28% |
| Blog, glossary, compare, templates, tools | 72 | 0 | 0 | 20 to 32% |

The city and country pages and the individual case studies are the weak groups. Blog, glossary, comparison, template and tool pages are clean.

## 1. Keep and improve (striking distance, positions 4 to 30)

Daily Step 2 works through these, 3 a day, oldest edit first. Direct answers go in the opening paragraph under the H1, not in a separate box (the owner removed the quick answer box sitewide on 16 Dec).

| Page | Impressions 90d | Position 90d | Main search | Free to edit from |
|---|---|---|---|---|
| /blog/business-calls-going-to-voicemail | 111 | 6.2 | business calls going to voicemail | now |
| /milliondollarcasestudy | 44 | 24.8 | agency webinar case study high ticket offer sold (9.8) | now |
| /compare | 42 | 22.8 | compare crm funnel reports side by side (21.6) | now |
| /compare/funnel-agency-vs-freelancer | 39 | 27.3 | funnel freelancer (35.3), marketing funnels freelance (27.3) | 24 Dec |
| /blog/best-funnel-builder-2026 | 32 | 20.2 | best funnel builder for mortgage and loan lead generation (9) | now |
| /blog | 27 | 21.7 | mixed | now |
| /blog/ai-sales-funnels-voice-lead-qualification-2026 | 24 | 26.1 | ai sales funnels | 29 Dec |
| /glossary/show-rate | 17 | 17.1 | show rate | now |
| /blog/meta-conversions-api-capi-lead-gen-funnel-setup-guide-2026 | 16 | 24.4 | conversions api setup | now |
| /webinar-funnels | 13 | 30.5 | webinar funnel (43.8) | now |
| /case-studies/roofing-lead-generation | 7 | 21.1 | roofing lead generation | now |
| /gohighlevel-agency | 7 | 30.0 | gohighlevel funnel builder for agencies (30.3) | now |
| /ai-voice-agents | 19 | 38.7 | ai voice agents | now |
| /scalelowticket | 323 | 46.1 | slo funnel agency (42.5), self liquidating offer funnel (41.5) | now |

## 2. Wrong page ranking (fix with internal links and anchors, no new pages)

| Search | Page Google shows | Position | Better page |
|---|---|---|---|
| hvac phone answering service | /ai-answering-service/canada | 11.7 | /ai-receptionist/hvac (has the section since 16 Dec) |
| construction answering service | /ai-answering-service/canada | 46.3 | /ai-receptionist/contractors |
| self liquidating offer funnel agency | split over /scalelowticket, /sales-funnel-agency, /funnels-for/marketing-agencies, /case-studies/low-ticket-funnels | 41 to 65 | /scalelowticket |
| medspa patient acquisition funnel | split over 4 med spa pages | 53 to 61 | /funnels-for/med-spas |
| sales funnels agency | /sales-funnel-agency and /funnels-for/marketing-agencies | 39 to 79 | /sales-funnel-agency |

## 3. Noindex list (needs owner approval)

A. Individual case studies with under 300 unique words and no impressions in 90 days (they stay live and linked for visitors; only removed from Google):
/case-studies/home-services-49-leads-at-13-03-cpl, /case-studies/roofing-537-leads-at-4-27-cpl, /case-studies/home-services-5-10-cost-per-lead, /case-studies/mva-388k-revenue-on-20k-ad-spend, /case-studies/mva-126-leads-at-17-16-cpl, /case-studies/home-services-337-appointments-booked, /case-studies/real-estate-247-leads-at-16-48-cpl, /case-studies/hvac-630-leads-at-23-09-cpl, /case-studies/real-estate-157-leads-at-28-cpl, /case-studies/real-estate-69-leads-at-11-57-cpl, /case-studies/low-ticket-funnel-20k-revenue-on-20k-ad-spend, /case-studies/mva-530-leads-at-27-cpl, /case-studies/lead-gen-152-leads, /case-studies/mortgage-492-leads-at-5-23-cpl (14 pages).
The case studies that have impressions or clicks stay indexed and get expanded instead, which needs owner input: client situation, what was built, timeline and results beyond the headline number ([[TODO: owner input]]).

B. City and country pages: no decision yet. They went live on 11 Dec, so 12 days of data is too little. Proposal: no new city or country pages; on 31 Jan 2027, noindex any of the 20 with no impressions in January. Until then, lower the shared text on the 6 that already get impressions (Canada, United Kingdom, New York, Toronto, UAE, Chicago) by replacing repeated blocks with local facts that have public sources.

C. Industry pages (/funnels-for/): keep all. All have over 600 unique words; trim the repeated blocks over time.

## 4. Merge list

None proposed. No two indexable pages share a main keyword.

## 5. 404 or 410 list

None found in the build. The Search Console "Not found (404)" report is needed to see old URLs Google still requests (owner export).

## 6. Redirect list

None needed. 30 redirect rules exist and no internal link points to a redirected URL.

## 7. Cleanup item for approval

1,371 internal links point to the 215 case study pages that are already noindex. Most come from /case-studies/all (214) and /case-studies/shopify-dtc-ecommerce (89); about 60 come from blog posts. Proposal: keep the directory links (visitors use them as proof), and point the blog post links at the matching indexable case study hub instead.

## 8. Lane check (needs owner decision)

/lead-generation-agency, /lead-generation-agency-dubai, /ai-appointment-setter, /ai-appointment-setter/real-estate and /ai-appointment-setter/insurance target lead generation agency and appointment setting terms, which the owner's lane rules give to another site. Options: keep as is, noindex, or refocus on funnel building. /lead-generation-agency gets 92 impressions at 62.6 ("lead generation funnel agency", "lead funnel agency").

## 9. Off-target searches (do not chase)

Questions about SEO software seats, third party brands (Profound, tgsalesagency), "customer appends cost", "upper funnel measurement software", Croatian "crm prodajni pipeline" and Arabic Dubai terms.

## 10. Comparison pages (Step 3 for this site)

Existing: gohighlevel-vs-hubspot (244 impressions at 75.5), clickfunnels-alternatives, gohighlevel-alternatives, gohighlevel-vs-systeme-io, clickfunnels-vs-kajabi, funnel-agency-vs-freelancer, vsl-funnel-vs-webinar-funnel, meta-pixel-vs-conversions-api, ai-voice-agent-vs-human-setter, plus the blog post GoHighLevel vs ClickFunnels.
New comparison pages need search volume and difficulty to pick keywords. That data costs paid credits (see open questions).

## Open questions for the owner

1. Approve the noindex list in 3A (14 thin case studies)? 
2. Lane pages in section 8: keep, noindex or refocus?
3. Blog links to noindex case studies (section 7): repoint to hubs?
4. Keyword volume and difficulty for keywords.csv and new pages: may paid keyword research credits be used?
5. Please export from Search Console: Indexing, Pages, the "not indexed" list (all reasons) and the "Not found (404)" list, into seo-ops/data/.
