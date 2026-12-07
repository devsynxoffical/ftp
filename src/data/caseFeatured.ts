/**
 * Case studies that stay in Google's index (owner request, 7 Dec 2026: cut the
 * share of near-duplicate pages from 61% of the site to about 20%).
 * Every other case study stays live for visitors, ads and sales, and is still
 * listed on its industry hub and on /case-studies/all, but carries
 * "noindex, follow" and is left out of the sitemap.
 * Selection: the cases with the most original write-up and reported figures in
 * each industry (three per service-business industry, fewer per ecommerce
 * group), plus the cases used as proof on service pages.
 */
export const FEATURED_CASE_SLUGS: ReadonlySet<string> = new Set([
  "agency-235-new-clients-signed",
  "coaching-116k-revenue-on-2214-ad-spend",
  "coaching-40-appointments-booked",
  "dtc-brand-1-6m-in-sales-at-4-2x-roas",
  "dtc-brand-40k-in-sales-at-4-2x-roas",
  "dtc-brand-42k-day-in-sales-at-4-6x-roas",
  "fashion-brand-53k-month-in-sales-at-4-41x-roas",
  "fitness-brand-156k-in-sales-at-4-8x-roas",
  "home-services-337-appointments-booked",
  "home-services-49-leads-at-13-03-cpl",
  "home-services-5-10-cost-per-lead",
  "hvac-55-leads-at-11-02-cpl",
  "hvac-5628-appointments-booked",
  "hvac-630-leads-at-23-09-cpl",
  "lead-gen-1131-leads-at-24-37-cpl",
  "lead-gen-152-leads",
  "low-ticket-funnel-1566-memberships-sold",
  "low-ticket-funnel-20k-revenue-on-20k-ad-spend",
  "low-ticket-funnel-3248-in-revenue",
  "low-ticket-funnel-58k-revenue-on-23k-ad-spend",
  "med-spa-1011-leads",
  "med-spa-12k-revenue-on-590-ad-spend",
  "med-spa-639k-in-revenue",
  "mortgage-154-leads-at-14-58-cpl",
  "mortgage-492-leads-at-5-23-cpl",
  "mortgage-65k-plus-revenue-on-5300-ad-spend",
  "mva-126-leads-at-17-16-cpl",
  "mva-388k-revenue-on-20k-ad-spend",
  "mva-530-leads-at-27-cpl",
  "real-estate-157-leads-at-28-cpl",
  "real-estate-247-leads-at-16-48-cpl",
  "real-estate-69-leads-at-11-57-cpl",
  "roofing-1068-leads-at-17-40-cpl",
  "roofing-52-booked-calls",
  "roofing-537-leads-at-4-27-cpl",
  "shopify-store-129k-in-sales-at-4-4x-roas",
  "shopify-store-148k-in-sales-at-37-percent-margin",
  "skincare-brand-26k-in-sales-at-4-39x-roas",
  "supplement-brand-166k-in-april-2023",
  "webinar-115k-revenue-on-15k-ad-spend",
]);
