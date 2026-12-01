import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://fonts.googleapis.com https://connect.facebook.net https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https:",
      "media-src 'self' blob: https:",
      "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com https://calendar.google.com",
      "connect-src 'self' https:",
      "frame-ancestors 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // 2026-11-26 (US city page plan, week 1): old "Lead Generation Agency in [State]" pages
      // conflicted with the QLX lane; they move to the AI answering service pillar and city pages.
      { source: "/locations", destination: "/ai-answering-service", permanent: true },
      { source: "/locations/texas", destination: "/ai-answering-service/houston-tx", permanent: true },
      { source: "/locations/new-york", destination: "/ai-answering-service/new-york-ny", permanent: true },
      { source: "/locations/florida", destination: "/ai-answering-service", permanent: true },
      { source: "/locations/california", destination: "/ai-answering-service", permanent: true },
      // 2026-11-20 (SEO Recovery Plan): the GoHighLevel expert page moved to the plan's target URL.
      { source: "/hire-gohighlevel-expert", destination: "/gohighlevel-agency", permanent: true },
      // 2026-11-05: corrected cost-per-lead figures changed these case slugs.
      // 2026-11-16: headline figures corrected to the dashboard shown in each video.
      { source: "/case-studies/shopify-store-301k-in-sales-at-4-7x-roas", destination: "/case-studies/shopify-store-279k-in-21-days-at-4-7x-roas", permanent: true },
      { source: "/case-studies/dtc-brand-168k-month-in-sales-at-4-9x-roas", destination: "/case-studies/dtc-brand-222k-in-february-2023-at-4-9x-roas", permanent: true },
      { source: "/case-studies/supplement-brand-192k-month-in-sales", destination: "/case-studies/supplement-brand-166k-in-april-2023", permanent: true },
      { source: "/case-studies/dtc-brand-280k-in-sales-at-5-0x-roas", destination: "/case-studies/dtc-brand-126k-in-sales-at-2-13x-roas", permanent: true },
      // 2026-11-13: duplicate post merged into its twin (same campaign, same day).
      { source: "/case-studies/shopify-store-162k-in-q4-at-4-7x-oct-2024", destination: "/case-studies/shopify-store-162k-in-q4-at-4-7x-roas", permanent: true },
      { source: "/case-studies/mva-6275-leads-at-50-cpl", destination: "/case-studies/mva-6275-leads-at-4-38-cpl", permanent: true },
      { source: "/case-studies/mva-126-leads-at-150-cpl", destination: "/case-studies/mva-126-leads-at-17-16-cpl", permanent: true },
      // Legacy .html and short URLs from the old static site. These used to be
      // rewrites, which served duplicate copies of each page (e.g. /contact.html
      // returned 200 with the contact page). Permanent redirects instead.
      { source: "/milliondollarcasestudy.html", destination: "/milliondollarcasestudy", permanent: true },
      { source: "/scalelowticket.html", destination: "/scalelowticket", permanent: true },
      { source: "/case-1m", destination: "/milliondollarcasestudy", permanent: true },
      { source: "/case-1m.html", destination: "/milliondollarcasestudy", permanent: true },
      { source: "/case-847k", destination: "/scalelowticket", permanent: true },
      { source: "/case-847k.html", destination: "/scalelowticket", permanent: true },
      { source: "/case-studies.html", destination: "/case-studies", permanent: true },
      { source: "/case-ecom.html", destination: "/case-ecom", permanent: true },
      { source: "/case-leadgen.html", destination: "/case-leadgen", permanent: true },
      { source: "/case.html", destination: "/case-studies", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      // 2026-12-01 (keyword flip plan): the Conversions API guide merged into the service page with the same keyword.
      { source: "/blog/meta-conversions-api-capi-lead-gen-funnel-setup-guide-2026", destination: "/meta-conversions-api-setup", permanent: true },
      // 2026-12-01 (keyword flip plan): merged into their target pages.
      { source: "/sales-funnel-agency", destination: "/", permanent: true },
      { source: "/gohighlevel-expert", destination: "/gohighlevel-agency", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
