# Daily blog plan: funnelsthatprint.com

Started 29 November 2026. One post a day, published by the scheduled task "Daily blog post (FTP)".

## Rules for every post

- One buyer question per post, inside the site's lane: AI receptionist, AI answering service, AI appointment setter, GoHighLevel, med spa lead generation, speed to lead.
- Never target "sales funnel agency", "lead generation agency", "pressure washing", roofing or MVA.
- AEO format: the first H2 repeats the question and is followed by a 40 to 60 word direct answer. Then a table or numbered steps, and 5 to 8 FAQs that match the FAQ schema word for word.
- GEO facts in every post: who it is for, price, setup time (5 to 10 days), one published result.
- Only figures already published on this site, or figures from a public source that is linked in the post.
- No em dashes. American English. A named author.
- Title under 60 characters, description under 155, one H1.
- At least 3 internal links: the money page for the topic, one related guide and one case study or tool.
- Posts go in `src/data/blogPostsDaily.ts`.

## Indexing routine for every post

1. Build, audit and deploy to Hostinger.
2. Confirm the post returns 200 on the live site and is in `/sitemap-content.xml` and `/feed.xml`.
3. Submit the post, `/blog` and the money page it links to through IndexNow. Bing as well once the Bing key is back.
4. The Google Indexing API is not used. The owner requests indexing in Search Console (URL Inspection) for the new post.
5. On day 7, check the post in URL Inspection and log whether Google has indexed it.

## Calendar

| Day | Date | Slug | Target question | Links to |
|---|---|---|---|---|
| 1 | Nov 29 | ai-receptionist-cost | How much does an AI receptionist cost? | /ai-receptionist |
| 2 | Nov 30 | ai-receptionist-vs-virtual-receptionist | AI receptionist vs virtual receptionist: which is better? | /ai-receptionist |
| 3 | Dec 1 | what-is-an-ai-appointment-setter | What is an AI appointment setter and how does it work? | /ai-appointment-setter |
| 4 | Dec 2 | med-spa-marketing-ideas | Med spa marketing ideas that fill the calendar | /funnels-for/med-spas |
| 5 | Dec 3 | what-is-speed-to-lead | What is speed to lead? | /speed-to-lead |
| 6 | Dec 4 | gohighlevel-white-label-pricing | GoHighLevel white label pricing explained | /gohighlevel-white-label |
| 7 | Dec 5 | ai-answering-service-vs-live-answering-service | AI answering service vs live answering service | /ai-answering-service |
| 8 | Dec 6 | is-an-ai-receptionist-worth-it | Is an AI receptionist worth it for a small business? | /ai-receptionist |
| 9 | Dec 7 | does-gohighlevel-have-an-ai-receptionist | Does GoHighLevel have an AI receptionist? | /gohighlevel-expert |
| 10 | Dec 8 | ai-appointment-setter-for-insurance-agents | AI appointment setter for insurance agents | /ai-appointment-setter/insurance |
| 11 | Dec 9 | how-to-reduce-med-spa-no-shows | How to reduce no-shows at a med spa | /funnels-for/med-spas |
| 12 | Dec 10 | gohighlevel-saas-mode | What is GoHighLevel SaaS mode? | /gohighlevel-white-label |
| 13 | Dec 11 | missed-call-text-back | What is missed call text back and does it work? | /speed-to-lead |
| 14 | Dec 12 | ai-receptionist-for-small-business | How to choose an AI receptionist for a small business | /ai-receptionist |
| 15 | Dec 13 | ai-lead-follow-up | What is AI lead follow-up? | /ai-appointment-setter |
| 16 | Dec 14 | after-hours-answering-service | After-hours answering service: AI or human? | /ai-answering-service |
| 17 | Dec 15 | med-spa-intro-offers | Med spa intro offers that bring paying clients | /funnels-for/med-spas |
| 18 | Dec 16 | gohighlevel-snapshots-for-agencies | GoHighLevel snapshots for agencies | /gohighlevel-white-label |
| 19 | Dec 17 | ai-receptionist-for-law-firms | Can an AI receptionist handle law firm intake calls? | /ai-receptionist |
| 20 | Dec 18 | ai-appointment-setter-vs-human-setter | AI appointment setter vs human setter: cost and results | /ai-appointment-setter |
| 21 | Dec 19 | how-to-hire-a-gohighlevel-expert | How to hire a GoHighLevel expert | /gohighlevel-expert |
| 22 | Dec 20 | ai-receptionist-for-medical-offices | AI receptionist for medical offices: what it can and cannot do | /ai-receptionist |
| 23 | Dec 21 | lead-response-time | Lead response time: how fast is fast enough? | /speed-to-lead |
| 24 | Dec 22 | virtual-receptionist-cost | How much does a virtual receptionist cost? | /ai-answering-service |
| 25 | Dec 23 | med-spa-facebook-ads | Med spa Facebook ads: what is allowed and what works | /funnels-for/med-spas |
| 26 | Dec 24 | ai-sms-appointment-setter | AI SMS appointment setter: how it books by text | /ai-appointment-setter |
| 27 | Dec 25 | gohighlevel-for-agencies | Is GoHighLevel worth it for agencies? | /gohighlevel-agency |
| 28 | Dec 26 | ai-receptionist-script | How to write an AI receptionist script | /ai-receptionist |
| 29 | Dec 27 | membership-funnel-examples | Membership funnel examples from real campaigns | /blog/membership-funnel |
| 30 | Dec 28 | ai-receptionist-for-restaurants | AI receptionist for restaurants: reservations and call overflow | /ai-receptionist |

Day 4 replaces the "Med spa marketing ideas" guide that was scheduled for Dec 15.

## Review

Every Monday: list the posts published in the last 7 days with their index status and impressions, and move any topic that shows impressions to the front of the following week as a follow-up post.
