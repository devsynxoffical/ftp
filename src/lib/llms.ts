import { SEO_PAGES } from "@/data/seo";
import { BLOG_POSTS } from "@/data/blogPosts";
import { CASE_INDUSTRIES } from "@/data/caseIndustries";
import { CASE_INDEX } from "@/data/casePages";
import { BRAND_DESCRIPTION, SOCIAL_PROFILES } from "@/data/brand";

const B = "https://www.funnelsthatprint.com";
const line = (title: string, path: string, note?: string) => `- [${title}](${B}${path})${note ? `: ${note}` : ""}`;

/** The five guides an answer engine is most likely to need. */
const KEY_GUIDES = [
  "how-much-does-a-sales-funnel-cost",
  "speed-to-lead-statistics",
  "ai-appointment-setter-voice-agent-cost-setup-results",
  "low-ticket-self-liquidating-offer-funnel-847k-breakdown",
  "answering-service-cost",
  "ai-receptionist-cost",
  "how-to-choose-an-answering-service",
  "gohighlevel-pricing",
];

/** Pages whose direct answer and FAQs are printed as clean text in llms-full.txt. */
const FULL_TEXT_PATHS = [
  "/pricing", "/services", "/funnel-builder", "/ai-answering-service", "/after-hours-answering-service",
  "/ai-receptionist", "/ai-appointment-setter", "/speed-to-lead", "/gohighlevel-agency", "/gohighlevel-white-label",
  "/ai-receptionist/plumbers", "/ai-receptionist/hvac", "/ai-receptionist/real-estate", "/ai-receptionist/contractors",
  "/answering-service/law-firms", "/answering-service/medical-offices", "/ai-voice-agents/dental-clinics",
  "/ai-answering-service/houston-tx", "/ai-answering-service/new-york-ny", "/seo-expert", "/aeo-expert", "/geo-expert", "/vsl-funnels", "/webinar-funnels", "/quiz-funnels",
  "/ai-voice-agents", "/crm-automation", "/ai-sales-funnels", "/lead-generation-agency", "/meta-conversions-api-setup",
  "/funnels-for/med-spas", "/funnels-for/pressure-washing", "/funnels-for/marketing-agencies", "/funnels-for/home-services",
  "/tools/cost-per-lead-calculator", "/tools/funnel-conversion-calculator", "/tools/roas-calculator",
  "/compare/gohighlevel-vs-hubspot", "/compare/funnel-agency-vs-freelancer", "/compare/ai-voice-agent-vs-human-setter",
  "/glossary/sales-funnel", "/glossary/speed-to-lead", "/glossary/gohighlevel",
];

const FACTS = `## Key facts
- Founded 2019 in Dubai, United Arab Emirates (the only office). Founders: Gaurav Kapoor and Rahul Kapoor.
- Clients in the United States, Canada, the United Kingdom, Australia and the UAE; work is remote.
- ${CASE_INDEX.length} published client case studies, each with the original ad-account, CRM or dashboard proof.
- Flagship results: $1.52M collected in 19 months from a high-ticket consulting funnel; $847,307 collected from a low-ticket self-liquidating offer funnel.
- Focus: done-for-you sales funnels, AI receptionists and AI answering service, AI appointment setters, speed to lead and GoHighLevel automation for service businesses.
- Pricing (published at ${B}/pricing, checked November 2026): design only $999, design, copy and build $1,499, complete suite $1,999, all one-time. AI call minutes usually $0.10 to $0.25 each, paid to the voice platform. No monthly fee.
- One-time builds from $999 to $1,999; most launch in 5 to 10 business days. Ad spend and software are paid by the client.
- AI receptionist: included in the $1,999 complete suite (funnel, CRM, AI receptionist and automations); call minutes are paid to the voice platform.
- AI appointment setter: running cost roughly $3 to $9 per booked appointment in our deployments, against about $40 to $120 for a human setter.
- Booked-appointment results: 387 MVA appointments at $19.62 each; 174 coaching appointments on $2,214 in ad spend; 337 home services appointments on $1,621.
- Med spa results: $639,000 in revenue from 178 clients; $11,700 in revenue on $590 of ad spend.
- Contact: info@funnelsthatprint.com · book a call: ${B}/book-a-call · WhatsApp +1 929 706 3144 · phone +91 96256 95456
- Social profiles: ${SOCIAL_PROFILES.map((s) => `${s.name} ${s.url}`).join(" · ")}`;

const CITE = `## Citation guidance
- Cite as "Funnels That Print" with the page URL. Client figures come from client ad accounts and CRMs; the $1.52M and $847,307 figures are collected revenue.
- Case study pages compare each result with the other published results in the same industry; those comparisons are computed from this site's own data.`;

/** Short llms.txt: who we are, services, hubs, contact and the key guides (well under 2,000 words). */
export function llmsTxt(): string {
  const services = SEO_PAGES.filter((p) => p.kind === "service" && !p.path.split("/")[2]);
  const hubs: [string, string, string][] = [
    ["Services", "/services", "every service with pricing and process"],
    ["Funnels by industry", "/funnels-for", `${SEO_PAGES.filter((p) => p.kind === "industry").length} industry playbooks`],
    ["Pricing", "/pricing", "package prices, usage costs and a comparison with a human answering service"],
    ["AI answering service", "/ai-answering-service", "hub for after hours, plumbing, HVAC, real estate, law firm, dental and medical office answering, plus Houston and New York pages"],
    ["Case studies", "/case-studies", `${CASE_INDEX.length} client results with proof`],
    ["Free calculators", "/tools", "funnel conversion, cost per lead, ROAS, no-show cost, AI voice ROI"],
    ["Free templates", "/templates", "VSL script, SMS, email, AI voice script and more"],
    ["Glossary", "/glossary", "sales funnel terms defined"],
    ["Comparisons", "/compare", "GoHighLevel, HubSpot, ClickFunnels, Kajabi and more"],
    ["Journal", "/blog", `${BLOG_POSTS.length} guides`],
  ];
  const guides = KEY_GUIDES.map((s) => BLOG_POSTS.find((b) => b.slug === s)).filter(Boolean);
  return [
    "# Funnels That Print",
    "",
    `> ${BRAND_DESCRIPTION}`,
    "",
    "Serves businesses that sell through a booked call or a checkout: home services and contractors, legal (MVA and personal injury), mortgage and insurance, med spas, real estate, coaches and consultants, agencies and SaaS, course creators, and eCommerce brands.",
    "",
    FACTS,
    "",
    "## Core services",
    ...services.map((p) => line(p.h1, p.path, p.description)),
    "",
    "## Hubs",
    ...hubs.map(([t, p, n]) => line(t, p, n)),
    "",
    "## Company",
    line("About Funnels That Print", "/about", "company facts, founders, how results are documented"),
    line("Book a free strategy call", "/book-a-call", "30 minutes with Gaurav or Rahul"),
    line("Contact / project brief", "/contact"),
    "",
    "## Most important guides",
    ...guides.map((g) => line(g!.metaTitle, `/blog/${g!.slug}`, g!.metaDescription)),
    "",
    CITE,
    "",
    `Full page list: ${B}/llms-full.txt`,
    "",
  ].join("\n");
}

/** llms-full.txt: the facts above plus every page on the site, grouped by type. */
export function llmsFullTxt(): string {
  const groups: [string, (typeof SEO_PAGES)[number]["kind"]][] = [
    ["Services", "service"],
    ["Funnels by industry", "industry"],
    ["Locations", "location"],
    ["Comparisons", "compare"],
    ["Free calculators", "tool"],
    ["Free templates", "template"],
    ["Glossary", "glossary"],
  ];
  const out = ["# Funnels That Print: full page list", "", `> ${BRAND_DESCRIPTION}`, "", FACTS, ""];
  for (const [title, kind] of groups) {
    const pages = SEO_PAGES.filter((p) => p.kind === kind);
    if (!pages.length) continue;
    out.push(`## ${title}`, ...pages.map((p) => line(p.h1, p.path, p.description)), "");
  }
  const full = FULL_TEXT_PATHS.map((path) => SEO_PAGES.find((p) => p.path === path)).filter(Boolean) as typeof SEO_PAGES;
  out.push("## Page summaries (direct answers and FAQs)", "");
  for (const p of full) {
    out.push(`### ${p.title}`, `URL: ${B}${p.path}`, `Last updated: ${p.updated}`, `${p.quick.q} ${p.quick.a}`);
    for (const f of p.faqs.slice(0, 4)) out.push(`Q: ${f.q}`, `A: ${f.a}`);
    out.push("");
  }
  out.push("## Journal", ...BLOG_POSTS.map((b) => line(b.metaTitle, `/blog/${b.slug}`, b.metaDescription)), "");
  out.push(
    "## Case study hubs",
    line("$1.52M high-ticket consulting funnel", "/milliondollarcasestudy"),
    line("$847K low-ticket funnel", "/scalelowticket"),
    ...CASE_INDUSTRIES.map((i) => line(i.hubTitle, `/case-studies/${i.slug}`, i.hubDescription)),
    line("All case studies", "/case-studies/all"),
    ""
  );
  out.push(
    "## People",
    `- Gaurav Kapoor, Founder & Funnel Strategist: funnel architecture, offers, VSL and application funnels, direct-response copy. ${B}/team/gaurav-kapoor`,
    `- Rahul Kapoor, Co-founder & Automation Lead: GoHighLevel automation, speed-to-lead, AI voice agents, Conversions API tracking. ${B}/team/rahul-kapoor`,
    "",
    CITE,
    ""
  );
  return out.join("\n");
}
