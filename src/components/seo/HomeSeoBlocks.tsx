import Link from "next/link";
import { CASE_INDUSTRIES } from "@/data/caseIndustries";
import { CASE_INDEX } from "@/data/casePages";

const BASE_URL = "https://www.funnelsthatprint.com";


type L = { href: string; label: string };

/** Most searched pages, grouped so the block reads like a directory, not a tag cloud. */
const GROUPS: { title: string; hub: L; links: L[] }[] = [
  {
    title: "Services",
    hub: { href: "/services", label: "All services" },
    links: [
      { href: "/ai-receptionist", label: "AI receptionist" },
      { href: "/gohighlevel-agency", label: "GoHighLevel agency" },
      { href: "/ai-answering-service", label: "AI answering service" },
      { href: "/gohighlevel-expert", label: "GoHighLevel expert" },
      { href: "/ai-appointment-setter", label: "AI appointment setter" },
      { href: "/speed-to-lead", label: "Speed to lead automation" },
      { href: "/gohighlevel-white-label", label: "GoHighLevel white label" },
      { href: "/scalelowticket", label: "Low ticket funnel agency" },
    ],
  },
  {
    title: "Funnels by industry",
    hub: { href: "/funnels-for", label: "All industries" },
    links: [
      { href: "/ai-receptionist/contractors", label: "AI receptionist for contractors" },
      { href: "/funnels-for/med-spas", label: "Med spas" },
      { href: "/ai-receptionist/real-estate", label: "AI receptionist for real estate" },
      { href: "/funnels-for/coaches", label: "Coaches" },
      { href: "/ai-answering-service/houston-tx", label: "AI answering service in Houston" },
      { href: "/ai-answering-service/new-york-ny", label: "AI answering service in New York" },
      { href: "/funnels-for/hvac", label: "HVAC" },
    ],
  },
  {
    title: "Free tools",
    hub: { href: "/tools", label: "All calculators" },
    links: [
      { href: "/tools/funnel-conversion-calculator", label: "Funnel conversion calculator" },
      { href: "/tools/cost-per-lead-calculator", label: "Cost per lead calculator" },
      { href: "/tools/roas-calculator", label: "ROAS calculator" },
      { href: "/templates/vsl-script-template", label: "VSL script template" },
      { href: "/templates/sms-follow-up-templates", label: "SMS follow-up templates" },
      { href: "/templates", label: "All templates" },
    ],
  },
  {
    title: "Learn",
    hub: { href: "/blog", label: "The journal" },
    links: [
      { href: "/blog/how-much-does-a-sales-funnel-cost", label: "How much does a sales funnel cost?" },
      { href: "/blog/membership-funnel", label: "Membership funnel guide" },
      { href: "/compare/gohighlevel-vs-hubspot", label: "GoHighLevel vs HubSpot" },
      { href: "/compare/funnel-agency-vs-freelancer", label: "Funnel agency vs freelancer" },
      { href: "/glossary", label: "Sales funnel glossary" },
      { href: "/compare", label: "All comparisons" },
    ],
  },
];

/** Every core service page, linked from the home page with its search phrase as the anchor. */
const ALL_SERVICES: L[] = [
  { href: "/ai-receptionist", label: "AI receptionist" },
  { href: "/ai-receptionist/hvac", label: "AI receptionist for HVAC" },
  { href: "/ai-receptionist/plumbers", label: "AI receptionist for plumbers" },
  { href: "/ai-receptionist/contractors", label: "AI receptionist for contractors" },
  { href: "/ai-receptionist/real-estate", label: "AI receptionist for real estate" },
  { href: "/ai-appointment-setter", label: "AI appointment setter" },
  { href: "/gohighlevel-expert", label: "GoHighLevel expert" },
  { href: "/sales-funnel-agency", label: "Sales funnel agency" },
  { href: "/lead-generation-agency", label: "Lead generation agency" },
  { href: "/facebook-ads-agency", label: "Facebook ads agency" },
  { href: "/gohighlevel-agency", label: "GoHighLevel agency" },
  { href: "/gohighlevel-white-label", label: "GoHighLevel white label" },
  { href: "/crm-automation", label: "CRM automation" },
  { href: "/speed-to-lead", label: "Speed to lead automation" },
  { href: "/ai-voice-agents", label: "AI voice agents" },
  { href: "/ai-agents", label: "AI agents for business" },
  { href: "/ai-sales-funnels", label: "AI sales funnels" },
  { href: "/lead-reactivation", label: "Database reactivation" },
  { href: "/landing-page-design", label: "Landing page design" },
  { href: "/sales-funnel-audit", label: "Sales funnel audit" },
  { href: "/vsl-funnels", label: "VSL funnels" },
  { href: "/webinar-funnels", label: "Webinar funnels" },
  { href: "/quiz-funnels", label: "Quiz funnels" },
  { href: "/meta-conversions-api-setup", label: "Meta Conversions API setup" },
  { href: "/funnels-for/ecommerce", label: "eCommerce funnels" },
  { href: "/funnels-for/roofing", label: "Roofing lead generation" },
  { href: "/funnels-for/hvac", label: "HVAC lead generation" },
  { href: "/funnels-for/solar", label: "Solar lead generation" },
  { href: "/funnels-for/real-estate", label: "Real estate lead generation" },
  { href: "/funnels-for/mortgage", label: "Mortgage leads" },
  { href: "/funnels-for/insurance", label: "Insurance leads" },
  { href: "/funnels-for/med-spas", label: "Med spa marketing" },
  { href: "/funnels-for/personal-injury-lawyers", label: "Personal injury leads" },
  { href: "/funnels-for/dentists", label: "Dental marketing" },
];

/**
 * Home "Explore" section (SEO plan): the answer-first quick answer, the most
 * searched pages grouped by intent, and every case study hub. Styled with the
 * site's section header, row lists and dark card so it reads as part of the page.
 */
export function HomeExplore() {
  return (
    <section className="sec box hx" aria-labelledby="hx-h">
      <div className="fx-head">
        <div>
          <div className="eyebrow mono">Explore</div>
          <h2 id="hx-h" className="h2 d">
            Find your <span className="it">answer.</span>
          </h2>
          <p className="lead">Services, industry playbooks, free calculators and guides, organised by what you came to solve.</p>
        </div>
      </div>

      <div className="hx-top">
        <aside className="hx-qa" aria-labelledby="hx-qa-h">
          <span className="hx-tag">Quick answer</span>
          <h3 id="hx-qa-h">What does Funnels That Print do?</h3>
          <p>
            Funnels That Print builds AI receptionists, AI appointment setters and GoHighLevel automation for local service
            businesses. Every call is answered 24/7, every new lead is contacted within 60 seconds, and qualified jobs are booked
            straight into your calendar. Setups launch in 5 to 10 business days, from $999, with 275+ documented results since 2019.
          </p>
          <div className="hx-qa-stats">
            <div><b>275+</b><span>documented results</span></div>
            <div><b>5-10</b><span>days per build</span></div>
            <div><b>$999</b><span>builds from</span></div>
          </div>
          <Link className="btn o" href="/book-a-call">
            Book a strategy call <i>&#8599;</i>
          </Link>
        </aside>

        <div className="hx-groups">
          {GROUPS.map((g) => (
            <nav key={g.title} className="hx-g" aria-label={g.title}>
              <span className="hx-gh mono">{g.title}</span>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>
                      {l.label}
                      <i aria-hidden="true">&#8599;</i>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="hx-hub" href={g.hub.href}>
                {g.hub.label} &rarr;
              </Link>
            </nav>
          ))}
        </div>
      </div>

      <nav className="hx-svc" aria-labelledby="hx-svc-h">
        <h3 id="hx-svc-h" className="hx-gh mono">All {ALL_SERVICES.length} services</h3>
        <ul>
          {ALL_SERVICES.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="hx-cases" aria-labelledby="hx-cases-h">
        <div className="hx-cases-head">
          <h3 id="hx-cases-h" className="h3 d">
            Case studies by <span className="it">industry</span>
          </h3>
          <Link className="btn g" href="/case-studies/all">
            All case studies <i>&#8599;</i>
          </Link>
        </div>
        <ul>
          {CASE_INDUSTRIES.map((i, n) => (
            <li key={i.slug}>
              <Link href={`/case-studies/${i.slug}`}>
                <span className="n mono">{String(n + 1).padStart(2, "0")}</span>
                <b>{i.hubTitle.replace(/ Case Studies$/, "")}</b>
                <span className="c mono">{CASE_INDEX.filter((c) => c.industry === i.slug).length} results</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Service structured data for the home page. */
export const HOME_SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${BASE_URL}/#service`,
      name: "AI receptionist, AI appointment setter and GoHighLevel automation",
      serviceType: "AI receptionist and marketing automation",
      provider: { "@id": `${BASE_URL}/#organization` },
      areaServed: { "@type": "Place", name: "Worldwide" },
      url: `${BASE_URL}/services`,
      description:
        "AI receptionists that answer every call, AI appointment setters that follow up with every lead in 60 seconds, and GoHighLevel automation for local service businesses.",
      offers: [
        { "@type": "Offer", name: "Design only", price: "999", priceCurrency: "USD" },
        { "@type": "Offer", name: "Design, copy and full build", price: "1499", priceCurrency: "USD" },
        { "@type": "Offer", name: "Complete suite with CRM, automation, AI booking and tracking", price: "1999", priceCurrency: "USD" },
      ],
    },
  ],
};
