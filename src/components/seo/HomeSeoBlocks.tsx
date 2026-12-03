/**
 * Service structured data for the home page. The home page "Explore" link
 * block moved to the header menus on 3 Dec 2026 (src/data/navMenu.ts).
 */
const BASE_URL = "https://www.funnelsthatprint.com";

/** Service structured data for the home page. */
export const HOME_SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${BASE_URL}/#service`,
      name: "Sales funnels, AI receptionist, AI appointment setter and GoHighLevel automation",
      serviceType: "Sales funnel builder and marketing automation",
      provider: { "@id": `${BASE_URL}/#organization` },
      areaServed: { "@type": "Place", name: "Worldwide" },
      url: `${BASE_URL}/services`,
      description:
        "Done-for-you sales funnels, AI receptionists that answer every call, AI appointment setters that follow up with every lead in 60 seconds, and GoHighLevel automation for local service businesses.",
      offers: [
        { "@type": "Offer", name: "Design only", price: "999", priceCurrency: "USD" },
        { "@type": "Offer", name: "Design, copy and full build", price: "1499", priceCurrency: "USD" },
        { "@type": "Offer", name: "Complete suite with CRM, automation, AI booking and tracking", price: "1999", priceCurrency: "USD" },
      ],
    },
  ],
};
