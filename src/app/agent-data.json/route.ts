import { pageIndex } from "@/lib/markdown";
import { SERVICE_COLUMNS } from "@/data/navMenu";
import { SOCIAL_PROFILES } from "@/data/brand";

export const dynamic = "force-static";

/**
 * Read-only data for the /mcp endpoint (scripts/hostinger/mcp.php) and the
 * in-browser WebMCP tools. Only facts already published on the site.
 */
export function GET() {
  const data = {
    name: "Funnels That Print",
    url: "https://www.funnelsthatprint.com",
    contact: {
      email: "info@funnelsthatprint.com",
      phone: "+91 96256 95456",
      whatsapp: "https://wa.me/919625695456",
      bookCall: "https://www.funnelsthatprint.com/book-a-call",
      contactPage: "https://www.funnelsthatprint.com/contact",
    },
    socialProfiles: SOCIAL_PROFILES,
    pricing: {
      currency: "USD",
      note: "One-time build prices. Ad spend, software subscriptions and AI call minutes are paid by the client to each platform. No monthly fee from Funnels That Print.",
      packages: [
        { name: "Design only", price: 999, includes: "Custom funnel design, desktop and mobile layouts, wireframes and developer handoff." },
        { name: "Design, copy and build", price: 1499, includes: "Design, direct-response copy, VSL script, full ClickFunnels or GoHighLevel build, order bumps and upsells, 14 days of QA." },
        { name: "Complete suite", price: 1999, includes: "Everything above plus CRM pipelines, email and SMS workflows, booking and reminders, AI voice booking agent, tracking and 30 days of support." },
      ],
      usage: "AI call minutes usually cost $0.10 to $0.25 each, paid to the voice platform.",
      setupTime: "Most builds are live in 5 to 10 business days.",
      pricingPage: "https://www.funnelsthatprint.com/pricing",
    },
    services: SERVICE_COLUMNS.map((c) => ({
      group: c.title,
      items: c.links.map((l) => ({ name: l.label, url: `https://www.funnelsthatprint.com${l.href}` })),
    })),
    pages: pageIndex(),
  };
  return Response.json(data, { headers: { "Cache-Control": "public, max-age=3600" } });
}
