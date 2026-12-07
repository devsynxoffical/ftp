/**
 * Header menus (owner request, 3 Dec 2026): the links that used to sit in the
 * home page "Explore" block now live in the header dropdowns, so every page
 * links to the main service, industry and resource pages. Link text uses each
 * page's main keyword. Keep this file free of heavy imports: the header is a
 * client component.
 */
export type NavLink = { href: string; label: string };
export type NavColumn = { title: string; links: NavLink[]; more?: NavLink };

export const SERVICE_COLUMNS: NavColumn[] = [
  {
    title: "Answering services",
    links: [
      { href: "/ai-answering-service", label: "AI answering service" },
      { href: "/ai-receptionist", label: "Answering service for small business" },
      { href: "/after-hours-answering-service", label: "After hours answering service" },
      { href: "/ai-receptionist/plumbers", label: "Plumbing answering service" },
      { href: "/ai-receptionist/hvac", label: "HVAC answering service" },
      { href: "/ai-receptionist/contractors", label: "Answering service for contractors" },
      { href: "/ai-receptionist/real-estate", label: "Real estate answering service" },
      { href: "/answering-service/law-firms", label: "Answering service for law firms" },
      { href: "/answering-service/medical-offices", label: "Medical answering service" },
      { href: "/ai-voice-agents/dental-clinics", label: "Dental answering service" },
    ],
  },
  {
    title: "AI and automation",
    links: [
      { href: "/ai-appointment-setter", label: "AI appointment setter" },
      { href: "/ai-voice-agents", label: "AI outbound calling" },
      { href: "/ai-chat-agent", label: "AI customer service" },
      { href: "/ai-agents", label: "AI sales tools" },
      { href: "/speed-to-lead", label: "Speed to lead" },
      { href: "/crm-automation", label: "GoHighLevel CRM" },
      { href: "/gohighlevel-agency", label: "GoHighLevel support" },
      { href: "/gohighlevel-white-label", label: "White label software" },
      { href: "/lead-reactivation", label: "Database reactivation" },
      { href: "/seo-expert", label: "SEO expert" },
      { href: "/aeo-expert", label: "AEO expert" },
      { href: "/geo-expert", label: "GEO expert" },
    ],
  },
  {
    title: "Funnels",
    links: [
      { href: "/funnel-builder", label: "Funnel builder" },
      { href: "/lead-generation-agency", label: "Lead generation funnel" },
      { href: "/vsl-funnels", label: "VSL funnels" },
      { href: "/webinar-funnels", label: "Webinar funnels" },
      { href: "/quiz-funnels", label: "Quiz funnels" },
      { href: "/scalelowticket", label: "Low ticket funnels" },
      { href: "/ai-sales-funnels", label: "AI sales funnels" },
      { href: "/landing-page-design", label: "Landing page design" },
      { href: "/sales-funnel-audit", label: "Sales funnel audit" },
      { href: "/meta-conversions-api-setup", label: "Meta Conversions API setup" },
    ],
  },
];

export const RESOURCE_COLUMNS: NavColumn[] = [
  {
    title: "Free calculators",
    links: [
      { href: "/tools/funnel-conversion-calculator", label: "Sales funnel calculator" },
      { href: "/tools/cost-per-lead-calculator", label: "Cost per lead calculator" },
      { href: "/tools/roas-calculator", label: "ROAS calculator" },
      { href: "/tools/no-show-cost-calculator", label: "No-show cost calculator" },
      { href: "/tools/ai-voice-agent-roi-calculator", label: "AI voice agent ROI calculator" },
    ],
    more: { href: "/tools", label: "All calculators" },
  },
  {
    title: "Templates",
    links: [
      { href: "/templates/vsl-script-template", label: "VSL script template" },
      { href: "/templates/sms-follow-up-templates", label: "SMS follow-up templates" },
      { href: "/templates/ai-voice-agent-script", label: "AI voice agent script" },
      { href: "/templates/email-nurture-sequence", label: "Email nurture sequence" },
      { href: "/templates/lead-qualification-questions", label: "Lead qualification questions" },
    ],
    more: { href: "/templates", label: "All templates" },
  },
  {
    title: "Guides",
    links: [
      { href: "/blog/how-much-does-a-sales-funnel-cost", label: "How much does a sales funnel cost?" },
      { href: "/blog/answering-service-cost", label: "How much does an answering service cost?" },
      { href: "/blog/gohighlevel-pricing", label: "GoHighLevel pricing" },
      { href: "/blog/best-funnel-builder-2026", label: "Sales funnel software compared" },
      { href: "/compare/funnel-agency-vs-freelancer", label: "Funnel agency vs freelancer" },
      { href: "/glossary", label: "Sales funnel glossary" },
    ],
    more: { href: "/blog", label: "The journal" },
  },
  {
    title: "Industries",
    links: [
      { href: "/funnels-for/med-spas", label: "Med spas" },
      { href: "/funnels-for/home-services", label: "Home services" },
      { href: "/funnels-for/hvac", label: "HVAC" },
      { href: "/funnels-for/roofing", label: "Roofing" },
      { href: "/funnels-for/real-estate", label: "Real estate" },
      { href: "/funnels-for/coaches", label: "Coaches" },
      { href: "/funnels-for/dentists", label: "Dentists" },
    ],
    more: { href: "/funnels-for", label: "All industries" },
  },
];

/** Case study hubs for the header, computed on the server and passed in as props. */
export type CaseHubLink = { href: string; label: string; count: number };
