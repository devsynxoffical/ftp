import type { SeoPage } from "./types";

/**
 * Growth plan pages (30 Nov 2026): the pricing page, the funnel builder
 * service page and the medical answering service page.
 * Rules: only prices and results already published on this site, human
 * answering service prices from PATLive's public pricing page (checked
 * 25 Nov 2026), no compliance claims on the medical page, no em dashes.
 */
const U = "2026-11-30";
const PATLIVE = "https://www.patlive.com/pricing/";
const SERVICES = { name: "Services", path: "/services" };
const HUB = { name: "AI answering service", path: "/ai-answering-service" };

export const GROWTH_PAGES: SeoPage[] = [
  {
    path: "/pricing",
    kind: "service",
    keyword: "ai receptionist pricing",
    serviceType: "AI receptionist and sales funnel builds",
    title: "AI Receptionist Pricing and Funnel Packages",
    description: "AI receptionist pricing and funnel packages: one-time builds at $999, $1,499 and $1,999, usage from $0.10 a minute and no monthly fee from us.",
    eyebrow: "Pricing",
    h1: "Pricing for AI Receptionist, Answering and Funnel Builds",
    intro:
      "Our <strong>AI receptionist pricing</strong> is a one-time build, not a subscription. There are three fixed packages: $999 for design only, $1,499 for design, copy and the full funnel build, and $1,999 for the complete suite with the CRM, automations and the AI receptionist. Call minutes are paid to the voice platform at its rates. We charge no monthly fee and no per-call fee.",
    quick: {
      q: "How much does an AI receptionist cost with Funnels That Print?",
      a: "The AI receptionist is part of the $1,999 complete suite, a one-time price that also covers the funnel, CRM pipeline and follow-up automations. Call minutes usually cost $0.10 to $0.25 each, paid to the voice platform. There is no monthly fee from us, and most builds are live in 5 to 10 business days.",
    },
    features: {
      eyebrow: "How pricing works",
      heading: "One price for the build,",
      accent: "usage at cost.",
      items: [
        { icon: "dollar", title: "One-time build price", text: "Each package is a fixed price agreed before work starts. There is no retainer for the build." },
        { icon: "phone", title: "Usage paid at cost", text: "Call minutes, texts and software plans are billed to you by the platform at its own rates." },
        { icon: "shield", title: "You own everything", text: "Pages, workflows, scripts and contacts sit in your own accounts and stay with you." },
        { icon: "calendar", title: "Live in 5 to 10 days", text: "Most builds go from kickoff to live in 5 to 10 business days." },
        { icon: "layers", title: "One connected system", text: "The complete suite joins the funnel, CRM, follow-up and AI receptionist in one account." },
        { icon: "chart", title: "Tracking included", text: "The complete suite includes conversion tracking, so booked calls can be traced to the ad." },
      ],
    },
    planner: { sell: "local" },
    sections: [
      {
        h2: "Package prices",
        html: `<div class="table-wrap"><table>
<thead><tr><th>Package</th><th>Price</th><th>What is included</th></tr></thead>
<tbody>
<tr><td>Design only</td><td>$999 one-time</td><td>Custom funnel design, desktop and mobile layouts, wireframes and developer handoff.</td></tr>
<tr><td>Design, copy and build</td><td>$1,499 one-time</td><td>Design, direct-response copy, VSL script, the full ClickFunnels or GoHighLevel build, order bumps and upsells, and 14 days of QA.</td></tr>
<tr><td>Complete suite</td><td>$1,999 one-time</td><td>Everything above plus CRM pipelines, email and SMS workflows, booking and reminders, the AI voice booking agent, tracking and 30 days of support.</td></tr>
</tbody></table></div>
<p>Ad spend, software subscriptions and AI calling minutes are paid directly by you to each platform. The same packages are listed on our <a href="/services">services</a> page.</p>`,
      },
      {
        h2: "What does an AI receptionist cost per month?",
        html: `<p>After the build, the running cost is talk time. Voice platforms bill by the minute, usually $0.10 to $0.25 per minute, and a booking call takes two to three minutes.</p>
<div class="table-wrap"><table>
<thead><tr><th>Calls a month</th><th>Minutes at 2.5 per call</th><th>Usage at $0.10 to $0.25 per minute</th></tr></thead>
<tbody>
<tr><td>20</td><td>50</td><td>$5 to $12.50</td></tr>
<tr><td>40</td><td>100</td><td>$10 to $25</td></tr>
<tr><td>80</td><td>200</td><td>$20 to $50</td></tr>
<tr><td>200</td><td>500</td><td>$50 to $125</td></tr>
</tbody></table></div>
<p>Follow-up texts and phone numbers are billed by the platform as well. The full breakdown is in <a href="/blog/ai-receptionist-cost">how much an AI receptionist costs</a>.</p>`,
      },
      {
        h2: "How does this compare with a human answering service?",
        html: `<p>A live answering service is the usual alternative, and it is billed as a monthly plan. The figures below are from <a href="${PATLIVE}" rel="nofollow noopener" target="_blank">PATLive's pricing page</a>, a fully human, US-based service, as listed in November 2026.</p>
<div class="table-wrap"><table>
<thead><tr><th>Minutes a month</th><th>Human service (PATLive plan)</th><th>AI usage after the build</th></tr></thead>
<tbody>
<tr><td>50</td><td>$99</td><td>$5 to $12.50</td></tr>
<tr><td>100</td><td>$189</td><td>$10 to $25</td></tr>
<tr><td>200</td><td>$349</td><td>$20 to $50</td></tr>
<tr><td>500</td><td>$759</td><td>$50 to $125</td></tr>
</tbody></table></div>
<p>The AI column is usage only, so add the one-time build when you compare. A person is still the better choice for sensitive or complex calls. See the <a href="/ai-answering-service">AI answering service</a> page and the <a href="/blog/answering-service-cost">answering service cost guide</a> for the detail.</p>`,
      },
      {
        h2: "Which package do I need?",
        html: `<ol>
<li><strong>You have a developer and need the design.</strong> Choose design only at $999.</li>
<li><strong>You need a working funnel, written and built.</strong> Choose design, copy and build at $1,499.</li>
<li><strong>You want calls answered and leads followed up automatically.</strong> Choose the complete suite at $1,999. This is the package that includes the <a href="/ai-receptionist">AI receptionist</a>, the <a href="/ai-appointment-setter">AI appointment setter</a> and <a href="/speed-to-lead">speed to lead</a> follow-up.</li>
</ol>
<p>If you are not sure, <a href="/book-a-call">book a call</a>. You get a plan and a fixed price within one business day.</p>`,
      },
      {
        h2: "How long does setup take, and what happens after launch?",
        html: `<ol>
<li><strong>Kickoff call.</strong> We map the offer, the call flow and the follow-up.</li>
<li><strong>Build.</strong> Design, copy, pages, CRM, workflows and the AI script are built in your accounts.</li>
<li><strong>Test.</strong> Forms, bookings, reminders and test calls are checked before any traffic is sent.</li>
<li><strong>Launch.</strong> Most builds are live in 5 to 10 business days.</li>
<li><strong>Support.</strong> The $1,499 package includes 14 days of QA and the complete suite includes 30 days of support.</li>
</ol>`,
      },
      {
        h2: "What is not included in the price?",
        html: `<ul>
<li><strong>Ad spend.</strong> You pay Meta or Google directly.</li>
<li><strong>Software subscriptions.</strong> For example your GoHighLevel or ClickFunnels plan. Current plan prices are in our <a href="/blog/gohighlevel-pricing">GoHighLevel pricing guide</a>.</li>
<li><strong>Usage.</strong> AI call minutes, SMS and phone numbers, billed by the platform.</li>
</ul>
<p>You can model the return before you spend with the <a href="/tools/funnel-conversion-calculator">funnel conversion calculator</a> and the <a href="/tools/ai-voice-agent-roi-calculator">AI voice agent ROI calculator</a>.</p>`,
      },
    ],
    proof: {
      heading: "Published results from builds at these prices",
      items: [
        { value: "337", label: "home services appointments booked on $1,621", href: "/case-studies/home-services-337-appointments-booked" },
        { value: "$115,500", label: "coaching revenue on $2,214 in ad spend", href: "/case-studies/coaching-116k-revenue-on-2214-ad-spend" },
        { value: "$1.52M", label: "high-ticket consulting funnel in 19 months", href: "/milliondollarcasestudy" },
      ],
      more: { label: "See all case studies", href: "/case-studies" },
    },
    faqs: [
      { q: "Is there a monthly fee for the AI receptionist?", a: "Not from us. The build is a one-time price inside the $1,999 complete suite. After launch you pay the voice platform for talk time, usually $0.10 to $0.25 per minute, plus any texts and phone numbers at the platform's rates. Your CRM software plan is also billed to you directly by the software company." },
      { q: "What is included in the $1,999 complete suite?", a: "The complete suite includes the funnel design, direct-response copy, the full build, CRM pipelines, email and SMS workflows, booking and reminders, the AI voice booking agent, conversion tracking and 30 days of support. It is one project with one price, so the funnel, the follow-up and the AI receptionist are built to work together." },
      { q: "Can I buy the AI receptionist on its own?", a: "The published packages are $999, $1,499 and $1,999, and the AI receptionist is part of the $1,999 complete suite. We do not publish a separate price for the receptionist alone. If you already have a funnel and CRM, book a call and we will scope what you need and give you a fixed price." },
      { q: "How much do AI call minutes cost?", a: "Voice platforms usually charge $0.10 to $0.25 per minute of talk time. A two to three minute booking call therefore costs roughly $0.20 to $0.75. A business with 80 calls a month uses about 200 minutes, which is $20 to $50 in usage. You pay this to the platform, not to us." },
      { q: "How does your pricing compare with a human answering service?", a: "A human service is a monthly plan. PATLive lists $99 a month for 50 minutes and $349 for 200 minutes as of November 2026. Our build is a one-time price, and 200 minutes of AI usage costs about $20 to $50. A person is still better for sensitive or complex calls." },
      { q: "Do you offer refunds or guarantees?", a: "We do not publish a results guarantee, because results depend on your offer, market and ad spend. What is fixed is the scope and the price: you get a written plan and a fixed quote before work starts, and the packages include 14 days of QA or 30 days of support after launch." },
      { q: "How long does a build take?", a: "Most builds are live in 5 to 10 business days from the kickoff call. The time covers design, copy, the page or funnel build, CRM and workflow setup, the AI receptionist script, calendar connection and test calls. Larger projects with several locations or calendars take longer, and we tell you before you commit." },
    ],
    related: ["/services", "/ai-receptionist", "/ai-answering-service", "/funnel-builder", "/after-hours-answering-service", "/blog/ai-receptionist-cost", "/blog/answering-service-cost", "/tools"],
    parent: SERVICES,
    updated: U,
  },
  {
    path: "/funnel-builder",
    kind: "service",
    keyword: "funnel builder",
    serviceType: "Done-for-you funnel building service",
    title: "Funnel Builder Service: Done-For-You Sales Funnels",
    description: "Funnel builder service, not software: we plan, write, design and build your sales funnel in ClickFunnels or GoHighLevel in 5 to 10 days. From $999.",
    eyebrow: "Funnel builder service",
    h1: "Funnel Builder Service: We Build It, You Own It",
    intro:
      "Most searches for a <strong>funnel builder</strong> find software. This page is about the other kind: a funnel builder service, where a team plans, writes, designs and builds the funnel for you inside the software you choose. We build in ClickFunnels and GoHighLevel, hand over every asset, and have documented 275+ client results since 2019. Builds start at $999 and are usually live in 5 to 10 business days.",
    quick: {
      q: "What is a funnel builder service?",
      a: "A funnel builder service is a team that builds your sales funnel for you, instead of software you learn and build in yourself. Ours covers strategy, copy, design, the build in ClickFunnels or GoHighLevel, follow-up automation and tracking. Packages cost $999 to $1,999 one-time, and most funnels are live in 5 to 10 business days.",
    },
    features: {
      eyebrow: "What you get",
      heading: "A finished funnel,",
      accent: "in your own account.",
      items: [
        { icon: "target", title: "Offer and funnel plan", text: "We map the offer, the traffic and the steps before anything is designed." },
        { icon: "chat", title: "Copy written for you", text: "Headlines, page copy, VSL script, emails and texts in a direct-response style." },
        { icon: "layers", title: "Design and build", text: "Desktop and mobile pages built in ClickFunnels or GoHighLevel, with order bumps and upsells where the offer needs them." },
        { icon: "flow", title: "Follow-up automation", text: "CRM pipeline, email and SMS workflows, booking and reminders in the complete suite." },
        { icon: "chart", title: "Tracking", text: "Conversion tracking so leads, bookings and sales are reported back to the ad platform." },
        { icon: "shield", title: "You own it", text: "Everything is built in your accounts and stays yours after the project." },
      ],
    },
    gallery: { heading: "Funnels built for real", slugs: ["coaching-116k-revenue-on-2214-ad-spend", "roofing-686-leads-at-5-31-cpl", "agency-15900-closed-in-10-days", "shopify-store-2-3m-in-sales-at-11-6x-roas"] },
    planner: { sell: "other" },
    sections: [
      {
        h2: "Funnel builder software or a funnel builder service?",
        html: `<div class="table-wrap"><table>
<thead><tr><th></th><th>Funnel builder software</th><th>Funnel builder service</th></tr></thead>
<tbody>
<tr><td>What you get</td><td>A tool with templates</td><td>A finished funnel</td></tr>
<tr><td>Who does the work</td><td>You or your team</td><td>Our strategist, copywriter, designer and builder</td></tr>
<tr><td>Cost</td><td>A monthly subscription</td><td>A one-time build from $999 to $1,999, plus your software plan</td></tr>
<tr><td>Time to launch</td><td>Depends on your time and skill</td><td>Usually 5 to 10 business days</td></tr>
<tr><td>Best for</td><td>People who want to build and test themselves</td><td>Owners who want it done and working</td></tr>
</tbody></table></div>
<p>You still need the software, because the funnel has to live somewhere. If you are choosing a tool, our <a href="/blog/best-funnel-builder-2026">best funnel builder comparison</a> covers six platforms, and <a href="/blog/gohighlevel-vs-clickfunnels-lead-generation-2026">GoHighLevel vs ClickFunnels</a> compares the two we build in most.</p>`,
      },
      {
        h2: "Who is a done-for-you funnel builder for?",
        html: `<ul>
<li><strong>Service businesses</strong> that sell through a booked call or an estimate, such as <a href="/funnels-for/home-services">home services</a> and <a href="/funnels-for/med-spas">med spas</a>.</li>
<li><strong>Coaches and consultants</strong> selling a high-ticket offer through a <a href="/vsl-funnels">VSL funnel</a> or a <a href="/webinar-funnels">webinar funnel</a>.</li>
<li><strong>Course and product sellers</strong> who need a checkout with order bumps and upsells, such as a <a href="/scalelowticket">low-ticket funnel</a>.</li>
<li><strong>Agencies</strong> that want funnels built for their clients under their own brand.</li>
</ul>
<p>It is not the right fit if you want to learn the software and build it yourself, or if you only need one simple opt-in page.</p>`,
      },
      {
        h2: "How does the funnel building process work?",
        html: `<ol>
<li><strong>Strategy call.</strong> We review the offer, the audience and the numbers, then choose the funnel type.</li>
<li><strong>Plan and price.</strong> You get a written plan and a fixed price within one business day.</li>
<li><strong>Copy and design.</strong> We write the copy and design the pages for desktop and mobile.</li>
<li><strong>Build.</strong> Pages, forms, checkout or calendar are built in your ClickFunnels or GoHighLevel account.</li>
<li><strong>Automation and tracking.</strong> In the complete suite we add the CRM pipeline, follow-up, reminders, the AI voice booking agent and conversion tracking.</li>
<li><strong>Test and launch.</strong> Every form, payment and booking is tested before launch, usually 5 to 10 business days after kickoff.</li>
</ol>`,
      },
      {
        h2: "Which tools do you build funnels in?",
        html: `<p>We build in <strong>ClickFunnels</strong> and <strong>GoHighLevel</strong>. ClickFunnels is the stronger checkout for low-ticket product funnels with order bumps and one-click upsells. GoHighLevel is the better system for booked-call offers, because the CRM, SMS, email, calendar and automation share one account. Many builds use both: the checkout in ClickFunnels and the follow-up in GoHighLevel. For GoHighLevel work specifically, see our <a href="/gohighlevel-agency">GoHighLevel agency</a> page.</p>`,
      },
      {
        h2: "What does a funnel builder service cost?",
        html: `<div class="table-wrap"><table>
<thead><tr><th>Package</th><th>Price</th><th>Includes</th></tr></thead>
<tbody>
<tr><td>Design only</td><td>$999 one-time</td><td>Funnel design, desktop and mobile layouts, wireframes, developer handoff.</td></tr>
<tr><td>Design, copy and build</td><td>$1,499 one-time</td><td>Design, copy, VSL script, full build, order bumps and upsells, 14 days of QA.</td></tr>
<tr><td>Complete suite</td><td>$1,999 one-time</td><td>Everything above plus CRM, email and SMS workflows, booking, AI voice booking agent, tracking and 30 days of support.</td></tr>
</tbody></table></div>
<p>Ad spend and software plans are paid by you. Full details are on the <a href="/pricing">pricing</a> page, and <a href="/blog/how-much-does-a-sales-funnel-cost">how much a sales funnel costs</a> compares this with freelancer and agency prices.</p>`,
      },
      {
        h2: "What results have these funnels produced?",
        html: `<p>Every result on this site is published with its original proof. Three examples:</p>
<ul>
<li>A high-ticket consulting funnel produced <a href="/milliondollarcasestudy">$1.52M in 19 months</a>.</li>
<li>A coaching funnel booked 174 qualified appointments and produced <a href="/case-studies/coaching-116k-revenue-on-2214-ad-spend">$115,500 in revenue on $2,214 of ad spend</a>.</li>
<li>A roofing funnel generated <a href="/case-studies/roofing-686-leads-at-5-31-cpl">686 leads at $5.31 per lead</a>.</li>
</ul>
<p>Results depend on the offer, the market and the ad spend, so none of these is a promise. More are in the <a href="/case-studies">sales funnel case studies</a>.</p>`,
      },
    ],
    proof: {
      heading: "Results from funnels we built",
      items: [
        { value: "$1.52M", label: "high-ticket consulting funnel in 19 months", href: "/milliondollarcasestudy" },
        { value: "$115,500", label: "coaching revenue on $2,214 in ad spend", href: "/case-studies/coaching-116k-revenue-on-2214-ad-spend" },
        { value: "686", label: "roofing leads at $5.31 per lead", href: "/case-studies/roofing-686-leads-at-5-31-cpl" },
      ],
      more: { label: "See all case studies", href: "/case-studies" },
    },
    faqs: [
      { q: "What is the best funnel builder?", a: "There is no single best funnel builder. It depends on where the funnel ends. For booked-call offers we pick GoHighLevel, because the CRM, SMS, calendar and automation share one account. For low-ticket product funnels with order bumps and upsells, ClickFunnels has the stronger checkout. Our comparison of six platforms explains the choice in detail." },
      { q: "Is a funnel builder service worth it compared with building it myself?", a: "It is worth it when your time is better spent selling, or when a funnel you built is not converting. A service brings strategy, copy, design and build skills in one project at a fixed price. If you enjoy building and have time to test, the software alone may be enough for a first version." },
      { q: "How long does it take to build a funnel?", a: "Most of our funnels are live in 5 to 10 business days after the kickoff call. That covers the plan, copy, design, build, automation and testing. A simple lead funnel is at the short end. A funnel with a checkout, upsells, a CRM pipeline and an AI booking agent is at the long end." },
      { q: "Do I own the funnel after it is built?", a: "Yes. We build inside your own ClickFunnels or GoHighLevel account, so the pages, copy, workflows, contacts and data are yours. There is no lock-in and no license fee to us. If you later move to another team or manage it yourself, nothing needs to be transferred or bought back." },
      { q: "Do you run the ads as well?", a: "The funnel builder service covers the funnel, the follow-up and the tracking. Ad management is a separate service for clients who want it, and many clients run their own ads or use their existing media buyer. Either way, we set up conversion tracking so the ad platform receives leads, bookings and sales." },
      { q: "Which funnel types do you build?", a: "We build VSL funnels, quiz funnels, webinar funnels, low-ticket and self-liquidating offer funnels, application funnels and lead funnels with instant quote forms. The type follows the offer. A premium offer that needs explaining suits a VSL, while a local service usually converts better with a short quiz and a fast callback." },
    ],
    related: ["/pricing", "/vsl-funnels", "/quiz-funnels", "/webinar-funnels", "/gohighlevel-agency", "/sales-funnel-audit", "/blog/best-funnel-builder-2026", "/seo-expert", "/blog/sales-funnel-examples", "/blog/sales-funnel-stages", "/compare/clickfunnels-alternatives"],
    parent: SERVICES,
    updated: U,
  },
  {
    path: "/answering-service/medical-offices",
    kind: "service",
    keyword: "medical answering service",
    serviceType: "Medical answering service",
    title: "Medical Answering Service: AI for Clinics and Offices",
    description: "Medical answering service that picks up every call, books and reschedules appointments, routes urgent calls to staff and covers nights and weekends.",
    eyebrow: "Medical answering service",
    h1: "Medical Answering Service for Clinics and Practices",
    intro:
      "A <strong>medical answering service</strong> picks up the calls your front desk cannot reach: lunch hours, busy mornings, evenings and weekends. Ours is an AI receptionist for medical offices. It answers on the first ring, books and reschedules appointments, answers practical questions such as hours and directions, and passes anything clinical or urgent to your staff. It does not give medical advice. The build is part of our one-time $1,999 complete suite and is usually live in 5 to 10 business days.",
    quick: {
      q: "What does a medical answering service do?",
      a: "A medical answering service answers patient calls when the front desk is busy or closed. Ours is AI-powered: it books and reschedules appointments, answers practical questions, and routes urgent or clinical calls to your staff. It gives no medical advice. The build is part of a one-time $1,999 suite and goes live in 5 to 10 business days.",
    },
    features: {
      eyebrow: "Built for clinics and practices",
      heading: "Every patient call",
      accent: "answered and routed.",
      items: [
        { icon: "phone", title: "Answers every call", text: "Overflow, lunch hours, evenings and weekends, with the practice name and a clear statement that it is an AI assistant." },
        { icon: "calendar", title: "Books and reschedules", text: "Offers real openings from your calendar, moves appointments and sends a text confirmation." },
        { icon: "shield", title: "Urgent call routing", text: "Calls that match the rules your practice sets are transferred to staff or the on-call number at once." },
        { icon: "chat", title: "Practical questions", text: "Hours, location, parking and what to bring, answered from a list your practice approves." },
        { icon: "swap", title: "Hands off to staff", text: "Clinical, billing and insurance questions go to your team with a short summary." },
        { icon: "layers", title: "Call log each morning", text: "Each call, its reason and outcome is recorded for the front desk." },
      ],
    },
    planner: { sell: "local" },
    sections: [
      {
        h2: "Who is a medical answering service for?",
        html: `<p>It suits practices where the phone rings more than the front desk can answer: family and specialty clinics, physical therapy and chiropractic offices, <a href="/ai-voice-agents/dental-clinics">dental clinics</a> and <a href="/funnels-for/med-spas">med spas</a>. The usual signs are callers on hold at opening time, voicemails that pile up over lunch, and new patients who call after work and book elsewhere when nobody answers.</p>
<p>It is not a fit for calls that need clinical judgment. Those go to your staff every time.</p>`,
      },
      {
        h2: "How does an AI receptionist for a medical office handle a call?",
        html: `<ol>
<li><strong>The call forwards.</strong> When the line is busy, unanswered or the office is closed, the call forwards to the AI. You keep your number.</li>
<li><strong>It answers with the practice name</strong> and says it is an AI assistant.</li>
<li><strong>It asks the reason for the call</strong> in general terms: a new appointment, a change, or a question.</li>
<li><strong>It checks urgency</strong> against the rules your practice sets.</li>
<li><strong>It books, answers or transfers.</strong> Routine callers get an appointment or an answer. Urgent and clinical calls go to staff.</li>
<li><strong>It confirms by text</strong> and logs the call for the front desk.</li>
</ol>`,
      },
      {
        h2: "What the service does not do",
        html: `<ul>
<li>It does not give medical advice, triage symptoms or interpret results.</li>
<li>It does not discuss diagnoses, prescriptions or treatment.</li>
<li>It does not quote fees or insurance coverage unless your practice provides exact wording.</li>
<li>It does not replace the emergency number. Callers who describe an emergency are told to hang up and call emergency services, in the wording your practice approves.</li>
</ul>
<p>This page makes no privacy or compliance claim. If your practice must meet specific privacy rules, raise them on the first call, before any build, so the call flow, the data collected and the tools used can be agreed with your compliance lead.</p>`,
      },
      {
        h2: "After-hours coverage for medical offices",
        html: `<p>Patients often call when the office is closed. The service answers at any hour, books routine appointments for the next open slot, and transfers calls that match your urgency rules to the on-call number, with a backup number and a text alert if nobody answers. More detail is on the <a href="/after-hours-answering-service">after hours answering service</a> page.</p>`,
      },
      {
        h2: "What does a medical answering service cost?",
        html: `<div class="table-wrap"><table>
<thead><tr><th>Cost</th><th>Amount</th><th>Paid to</th></tr></thead>
<tbody>
<tr><td>Build</td><td>Included in the $1,999 complete suite, one-time</td><td>Funnels That Print</td></tr>
<tr><td>Call minutes</td><td>Usually $0.10 to $0.25 per minute of talk time</td><td>The voice platform, directly</td></tr>
<tr><td>Monthly fee from us</td><td>None</td><td>Not applicable</td></tr>
</tbody></table></div>
<p>Setup takes 5 to 10 business days. All packages are on the <a href="/pricing">pricing</a> page.</p>`,
      },
      {
        h2: "Medical answering service: AI or a human service?",
        html: `<p>Human medical answering services are a good fit for practices that want a person on every call. The comparison below uses <a href="${PATLIVE}" rel="nofollow noopener" target="_blank">PATLive's published prices</a>, a fully human, US-based answering service, as listed in November 2026.</p>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Human answering service (PATLive)</th><th>AI answering service (our build)</th></tr></thead>
<tbody>
<tr><td>200 minutes a month</td><td>$349 plan</td><td>About $20 to $50 in usage</td></tr>
<tr><td>On the call</td><td>Takes a message or follows a script</td><td>Books or moves the appointment in your calendar</td></tr>
<tr><td>Several calls at once</td><td>Depends on staffing</td><td>All answered at once</td></tr>
<tr><td>Best for</td><td>Worried callers and anything clinical</td><td>Scheduling, practical questions and overflow</td></tr>
</tbody></table></div>
<p>Many practices use both: AI for scheduling and overflow, and people for anything clinical. The full comparison is on our <a href="/ai-answering-service">AI answering service</a> page.</p>`,
      },
      {
        h2: "Medical office answering service and physician answering service",
        html: `<p>A <strong>medical office answering service</strong> covers the front desk of a clinic or practice. A <strong>physician answering service</strong> usually means the same, with extra focus on after-hours calls routed to the doctor on call. Our setup handles both: scheduling and practical questions are answered by the AI receptionist, and calls that match your urgency rules go straight to the on-call number. It gives no medical advice and makes no privacy or compliance claim; those requirements are agreed with your practice before anything is built.</p>`,
      },
    ],
    proof: {
      heading: "Booking results from our client systems",
      items: [
        { value: "1,011", label: "med spa leads on $4,703 of ad spend", href: "/case-studies/med-spa-marketing" },
        { value: "337", label: "home services appointments booked on $1,621", href: "/case-studies/home-services-337-appointments-booked" },
        { value: "5 to 10 days", label: "typical build time from kickoff to live", href: "/services" },
      ],
    },
    faqs: [
      { q: "Can a medical answering service book appointments?", a: "Ours can. It reads real openings from your calendar, books new and existing patients, moves or cancels appointments, and sends a text confirmation. Appointment types, lengths and which providers can be booked are set by your practice before launch, so the assistant only offers slots you want filled." },
      { q: "Does the AI give medical advice?", a: "No. It does not triage symptoms, discuss diagnoses or advise on treatment. When a caller asks a clinical question, it explains that a member of staff will help and transfers the call or takes a message, following the rules your practice sets. Callers who describe an emergency are directed to emergency services." },
      { q: "How much does a medical answering service cost?", a: "Ours is a one-time build inside the $1,999 complete suite, with call minutes usually $0.10 to $0.25 each, paid to the voice platform. A fully human service such as PATLive lists $349 a month for 200 minutes as of November 2026. We charge no monthly fee for the receptionist." },
      { q: "Is the service compliant with medical privacy rules?", a: "We make no compliance claim on this page. Privacy requirements differ by practice and by what is collected on a call. Raise your requirements on the first call. We will agree the call flow, the data collected and the tools used with your compliance lead before anything is built or connected." },
      { q: "Does it answer after hours and on weekends?", a: "Yes. It answers at any hour, books routine appointments for the next open slot and transfers calls that match your urgency rules to the on-call number. If the on-call person does not answer, it tries a backup number, takes details and alerts your team by text." },
      { q: "Do we need to change our phone number or phone system?", a: "No. You keep your number. Calls forward to the assistant when the line is busy, unanswered or the office is closed, and forwarding rules can change by time of day. Setup, including the script, calendar connection and test calls, usually takes 5 to 10 business days." },
    ],
    related: ["/ai-answering-service", "/after-hours-answering-service", "/ai-voice-agents/dental-clinics", "/funnels-for/med-spas", "/ai-receptionist", "/pricing", "/answering-service/law-firms", "/ai-answering-service/miami-fl", "/ai-answering-service/chicago-il", "/ai-answering-service/florida"],
    parent: HUB,
    updated: "2026-12-01",
  },
];
