import type { SeoPage } from "./types";
import { GERMANY_HREFLANG } from "./internationalDe";

/**
 * Country pages for the AI answering service (owner request, 7 Dec 2026):
 * the USA stays the primary market (the pillar and its US city pages), and
 * these pages open the UK, Australia, Canada, Germany and the UAE.
 * They live at /ai-answering-service/{country}, next to the US city pages.
 * Rules: each page is written for its market (local terms, time zones, phone
 * numbers, calling rules with a public source), no invented local results,
 * no local address, prices in US dollars as published, no em dashes.
 * Rule summaries are general information, not legal advice.
 * City and region pages are added under the same folder in later batches.
 */
const PILLAR = { name: "AI answering service", path: "/ai-answering-service" };
const U = "2026-12-07";
const EXT = 'rel="nofollow noopener" target="_blank"';

/** Countries with a live page. The pillar's "Countries we serve" block is built from this list. */
export const ANSWERING_COUNTRIES = [
  { path: "/ai-answering-service/united-kingdom", name: "the United Kingdom" },
  { path: "/ai-answering-service/australia", name: "Australia" },
  { path: "/ai-answering-service/canada", name: "Canada" },
  { path: "/ai-answering-service/germany", name: "Germany" },
  { path: "/ai-answering-service/uae", name: "the United Arab Emirates" },
];

const PROOF = {
  heading: "Published results from the same systems (mostly US clients)",
  items: [
    { value: "5,628", label: "HVAC appointments booked", href: "/case-studies/hvac-5628-appointments-booked" },
    { value: "542", label: "Remodeling leads at $23.82 each", href: "/case-studies/home-services-542-leads-at-23-82-cpl" },
    { value: "247", label: "Real estate leads at $16.48 each", href: "/case-studies/real-estate-247-leads-at-16-48-cpl" },
    { value: "1,011", label: "Med spa leads", href: "/case-studies/med-spa-1011-leads" },
  ],
  more: { label: "See all case studies", href: "/case-studies/all" },
};

const pricing = (who: string, currency: string) =>
  `<p>Pricing is the same for ${who} as for our US clients, and it is charged in US dollars: a one-time $999 for design only, $1,499 for design, copy and full build, or $1,999 for the complete suite with the funnel, CRM, AI receptionist and automations. Your card or bank converts to ${currency} at the rate on the day. Call minutes are paid directly to the voice platform at its usage rates, and there is no monthly fee from us. Full details are on the <a href="/pricing">pricing page</a>.</p>`;

export const INTERNATIONAL_PAGES: SeoPage[] = [
  {
    path: "/ai-answering-service/united-kingdom",
    kind: "location",
    keyword: "answering service uk",
    serviceType: "AI answering service",
    area: { name: "United Kingdom", type: "Country" },
    title: "AI Answering Service UK: 24/7 Call Answering",
    description: "AI answering service for UK businesses: every call answered 24/7 in UK time, questions handled and appointments booked. One-time build, live in 5-10 days.",
    eyebrow: "United Kingdom",
    h1: "AI Answering Service for UK Businesses",
    intro:
      "Looking for an <strong>answering service in the UK</strong>? Our AI answering service works as a telephone answering service and virtual receptionist for UK tradespeople, estate agents, solicitors and clinics. It answers every call in UK time, day or night, handles common questions, books the appointment into your diary and texts your team a summary. You keep your existing number. The build is a one-time fee, and most setups are live within 5 to 10 business days of the kickoff call.",
    quick: {
      q: "How does an AI answering service work for a UK business?",
      a: "You divert unanswered or out-of-hours calls from your existing UK number to the AI. It answers at once in a natural voice, follows your script, books appointments into your calendar in UK time and sends you a summary. Calls that need a person are transferred to the phone you choose.",
    },
    sections: [
      {
        h2: "How it fits the way UK businesses take calls",
        html: `<ul>
<li><strong>Your number stays the same.</strong> Geographic 01 and 02 numbers, 03 numbers, 0800 freephone and 07 mobiles can all divert to the AI when you are busy or closed.</li>
<li><strong>One time zone, with a clock change.</strong> The agent follows GMT in winter and British Summer Time in summer, so opening hours and bookings stay correct all year.</li>
<li><strong>UK wording.</strong> Scripts use the terms your callers use: diary, postcode, quote, call-out, engineer, solicitor, estate agent.</li>
<li><strong>All four nations.</strong> We set it up remotely for businesses in England, Scotland, Wales and Northern Ireland.</li>
</ul>`,
      },
      {
        h2: "Automated phone answering that books, not a phone menu",
        html: `<p>Most <strong>automated phone answering</strong> in the UK is a recorded menu: press 1 for sales, press 2 for accounts, then voicemail. Callers who want a quote or an appointment often hang up and ring the next business. Our automated answering service works differently. The caller speaks normally, the AI asks the questions your team would ask, such as the postcode, the problem and a good time, and books the slot into your diary while the caller is still on the line.</p>
<p>It covers the jobs people expect from an automated call answering service: answering every call, taking messages, routing urgent calls to a mobile and sending a summary by text or email. The difference is that the call ends with a booking or a qualified enquiry instead of a voicemail. For calls only outside opening hours, see the <a href="/after-hours-answering-service">after-hours answering service</a>.</p>`,
      },
      {
        h2: "What we set up for UK industries",
        html: `<ul>
<li><strong>Trades:</strong> plumbers, heating engineers, electricians and builders who are on a job when the phone rings. The agent takes the postcode and the problem and books the visit. See the <a href="/ai-receptionist/plumbers">AI receptionist for plumbers</a> and <a href="/ai-receptionist/contractors">for contractors</a>.</li>
<li><strong>Estate and letting agents:</strong> viewing requests and valuation enquiries booked outside office hours. See the <a href="/ai-receptionist/real-estate">real estate answering service</a>.</li>
<li><strong>Solicitors:</strong> new enquiry intake with the matter type and contact details, passed to the right fee earner. See the <a href="/answering-service/law-firms">answering service for law firms</a>.</li>
<li><strong>Clinics and dental practices:</strong> booking, rescheduling and common questions. The agent does not give medical advice.</li>
</ul>`,
      },
      {
        h2: "UK rules to know before you switch it on",
        html: `<p>This is a general overview, not legal advice; check the current rules with your own adviser.</p>
<ul>
<li><strong>Answering inbound calls</strong> is the main job, and the caller chose to ring you.</li>
<li><strong>Call recordings and transcripts</strong> contain personal data, so UK GDPR applies: tell callers the call is recorded and keep recordings only as long as you need them. The <a href="https://ico.org.uk/" ${EXT}>Information Commissioner's Office</a> publishes the guidance.</li>
<li><strong>Outbound follow-up calls and texts</strong> fall under the Privacy and Electronic Communications Regulations. Live marketing calls must not go to numbers on the <a href="https://www.tpsonline.org.uk/" ${EXT}>Telephone Preference Service</a> unless the person has agreed to your calls, and marketing texts need consent. Our forms store that consent with a timestamp.</li>
<li><strong>Disclosure.</strong> The agent says it is an AI assistant at the start of the call.</li>
</ul>`,
      },
      {
        h2: "Pricing for UK businesses",
        html: pricing("UK businesses", "pounds"),
      },
      {
        h2: "Our UK experience, stated plainly",
        html: `<p>Funnels That Print has built funnels and follow-up systems since 2019. Most of our published case studies are US businesses, with some in Canada, the UK and Australia, and we do not present US numbers as UK results. The system is the same everywhere; what we adapt for the UK is the script wording, the hours, the number setup and the consent text. We have a city page for <a href="/ai-answering-service/london">London</a>. The <a href="/ai-answering-service">AI answering service</a> page explains the full service.</p>`,
      },
    ],
    proof: PROOF,
    faqs: [
      { q: "Can I keep my existing UK phone number?", a: "Yes. You keep your current landline, 03, 0800 or mobile number and set a divert to the AI for calls you cannot answer, or for all calls outside opening hours. Customers dial the same number as before. If you want a separate number for adverts or tracking, we can add one." },
      { q: "Does it work outside UK office hours and on bank holidays?", a: "Yes. The agent answers 24 hours a day, including evenings, weekends and bank holidays. You decide what happens out of hours: book the next available slot, take a detailed message, or send genuine emergencies, such as a burst pipe, straight to your on-call phone." },
      { q: "Is this an automated answering service or a phone menu?", a: "It is an automated answering service without a phone menu. Callers talk to the AI in plain English instead of pressing buttons. It answers questions, takes the details your team needs and books appointments into your diary during the call. Calls that need a person are transferred, and you get a text summary of every call." },
      { q: "Does the AI have a British voice?", a: "Voice platforms offer a range of English voices, including British accents. On the kickoff call you choose the voice, and we test it with UK place names, postcodes and the terms your trade uses before launch. If a caller is not understood, the call transfers to your team." },
      { q: "Is the price in pounds?", a: "Our builds are priced in US dollars: $999, $1,499 or $1,999 as a one-time fee. Your card or bank converts the payment to pounds at the rate on the day. Call minutes are billed separately by the voice platform, and we charge no monthly fee for the answering service." },
      { q: "Is an AI answering service allowed under UK data protection law?", a: "Businesses can use one, and the same rules apply as for any phone system that records calls: tell callers about recording, protect the data and delete it when it is no longer needed. This is general information, not legal advice, so confirm your own setup with your adviser or the ICO guidance." },
    ],
    related: ["/ai-answering-service", "/ai-answering-service/deutschland", "/ai-answering-service/london", "/ai-answering-service/australia", "/ai-answering-service/canada", "/ai-receptionist/plumbers", "/answering-service/law-firms", "/after-hours-answering-service", "/ai-answering-service/germany", "/ai-answering-service/uae"],
    parent: PILLAR,
    updated: "2026-12-19",
  },
  {
    path: "/ai-answering-service/australia",
    kind: "location",
    keyword: "answering service australia",
    serviceType: "AI answering service",
    area: { name: "Australia", type: "Country" },
    title: "AI Answering Service Australia: Calls Answered 24/7",
    description: "AI answering service for Australian businesses: a virtual receptionist that answers 24/7 in your time zone and books jobs. Live in 5-10 days.",
    eyebrow: "Australia",
    h1: "AI Answering Service for Australian Businesses",
    intro:
      "Need an <strong>answering service in Australia</strong> that does more than take a message? Our AI answering service works as a virtual receptionist for tradies, real estate agencies, clinics and professional firms. It answers every call in your local time zone, handles common questions, books the job into your calendar and texts you a summary. You keep your existing number, the build is a one-time fee, and most setups are live within 5 to 10 business days.",
    quick: {
      q: "How does an AI answering service work for an Australian business?",
      a: "You divert missed or after-hours calls from your existing Australian number to the AI. It picks up at once, follows your script, checks the suburb and postcode, books the job into your calendar in your state's time zone and texts you a summary. Calls that need a person are transferred to you.",
    },
    sections: [
      {
        h2: "Built for Australian time zones and numbers",
        html: `<ul>
<li><strong>Three time zones, and daylight saving in some states.</strong> Eastern, Central and Western time differ, and New South Wales, Victoria, South Australia, Tasmania and the ACT change their clocks while Queensland, the Northern Territory and Western Australia do not. The agent books in the caller's local time, which matters if you serve more than one state.</li>
<li><strong>Your number stays the same.</strong> Landlines with 02, 03, 07 and 08 area codes, mobiles, and 13, 1300 and 1800 numbers can all divert to the AI.</li>
<li><strong>Local wording.</strong> Scripts use suburb, postcode, quote, call-out fee and the trade terms your customers use.</li>
</ul>`,
      },
      {
        h2: "What we set up for Australian industries",
        html: `<ul>
<li><strong>Tradies:</strong> plumbers, electricians, air conditioning and building companies that cannot answer on the tools. The agent captures the address and the fault and books the visit. See the <a href="/ai-receptionist/plumbers">AI receptionist for plumbers</a> and the <a href="/ai-receptionist/hvac">HVAC answering service</a>.</li>
<li><strong>Real estate agencies:</strong> buyer, seller and rental enquiries answered after hours, with inspections booked. See the <a href="/ai-receptionist/real-estate">real estate answering service</a>.</li>
<li><strong>Clinics and dental practices:</strong> bookings, reschedules and common questions, with no medical advice given.</li>
<li><strong>Follow-up:</strong> callers who do not book get a text from the <a href="/ai-appointment-setter">AI appointment setter</a>.</li>
</ul>`,
      },
      {
        h2: "Australian rules to know",
        html: `<p>This is a general overview, not legal advice; confirm the current rules with your own adviser.</p>
<ul>
<li><strong>Answering inbound calls</strong> is the core of the service, and the caller chose to ring you.</li>
<li><strong>Outbound marketing calls</strong> must respect the <a href="https://www.donotcall.gov.au/" ${EXT}>Do Not Call Register</a>, which is run by the Australian Communications and Media Authority. The telemarketing standard also limits calling times: weekdays from 9 am to 8 pm, Saturdays from 9 am to 5 pm, and not on Sundays or national public holidays. We set those windows in the dialer.</li>
<li><strong>Marketing texts and emails</strong> need consent, sender identification and an unsubscribe option under the Spam Act. Our forms store consent with a timestamp.</li>
<li><strong>Recordings</strong> hold personal information, so callers are told the call is recorded, and state rules on recording calls apply.</li>
</ul>`,
      },
      {
        h2: "Pricing for Australian businesses",
        html: pricing("Australian businesses", "Australian dollars"),
      },
      {
        h2: "Our Australian experience, stated plainly",
        html: `<p>Most of our published case studies are US businesses, with some in Canada, the UK and Australia. We do not relabel US numbers as Australian results. The call flow, booking logic and follow-up are the same everywhere; for Australia we adapt the time zones, the wording, the number setup and the consent text. We have a city page for <a href="/ai-answering-service/sydney">Sydney</a>. The <a href="/ai-answering-service">AI answering service</a> page covers the full service.</p>`,
      },
    ],
    proof: PROOF,
    faqs: [
      { q: "Can it handle different time zones across Australia?", a: "Yes. The agent asks for the suburb or postcode early in the call and books in that location's local time, including daylight saving where it applies. A business based in Brisbane can take bookings for Sydney or Perth without the appointment landing an hour or more out." },
      { q: "Can I keep my 1300 number or mobile?", a: "Yes. You keep the number your customers already know, whether it is a landline, a mobile, a 13 or 1300 number or an 1800 number, and set a divert to the AI for missed or after-hours calls. We can add a separate tracking number for adverts if you want one." },
      { q: "Does the AI have an Australian accent?", a: "Voice platforms offer a choice of English voices, including Australian accents. You pick the voice on the kickoff call, and we test it with local suburb names and trade terms before launch. Anyone the agent cannot understand is transferred to your team instead of being left stuck." },
      { q: "Is the price in Australian dollars?", a: "Builds are priced in US dollars: $999, $1,499 or $1,999, paid once. Your card or bank converts the amount to Australian dollars at the rate on the day. Call minutes are billed by the voice platform at its usage rates, and we do not charge a monthly fee." },
      { q: "Can it take after-hours emergency calls for tradies?", a: "Yes. You define what counts as an emergency, for example a burst pipe or no power, and the agent sends those calls to your on-call mobile straight away. Everything else is booked into the next free slot, so you are only woken for jobs you want to take." },
    ],
    related: ["/ai-answering-service", "/ai-answering-service/sydney", "/ai-answering-service/united-kingdom", "/ai-answering-service/canada", "/ai-receptionist/plumbers", "/ai-receptionist/hvac", "/after-hours-answering-service", "/ai-answering-service/germany", "/ai-answering-service/uae"],
    parent: PILLAR,
    updated: U,
  },
  {
    path: "/ai-answering-service/canada",
    kind: "location",
    keyword: "answering service canada",
    serviceType: "AI answering service",
    area: { name: "Canada", type: "Country" },
    title: "AI Answering Service Canada: 24/7 AI Receptionist",
    description: "AI answering service for Canadian businesses: calls answered 24/7 across six time zones, in English or French, with jobs booked. Live in 5-10 days.",
    eyebrow: "Canada",
    h1: "AI Answering Service for Canadian Businesses",
    intro:
      "Looking for an <strong>answering service in Canada</strong> that books the job instead of taking a message? Our AI answering service acts as a virtual receptionist for contractors, HVAC and plumbing companies, real estate teams, clinics and law firms from British Columbia to Newfoundland. It answers every call in the caller's time zone, handles common questions, books the appointment and texts your team a summary. The build is a one-time fee, and most setups are live within 5 to 10 business days.",
    quick: {
      q: "How does an AI answering service work for a Canadian business?",
      a: "You forward missed or after-hours calls from your existing Canadian number to the AI. It answers immediately, follows your script, asks for the postal code, books the appointment in the right time zone and texts you a summary. Calls that need a person are transferred to the phone you choose.",
    },
    sections: [
      {
        h2: "Built for Canadian time zones, numbers and languages",
        html: `<ul>
<li><strong>Six time zones.</strong> Pacific, Mountain, Central, Eastern, Atlantic and Newfoundland time, with Newfoundland half an hour ahead of Atlantic. The agent books in the caller's local time.</li>
<li><strong>Same numbering plan as the US.</strong> Canadian numbers use country code +1 and standard area codes, and toll-free numbers work the same way, so call forwarding is simple to set up.</li>
<li><strong>English and French.</strong> Quebec callers expect service in French. Tell us which languages your customers use and we confirm what the voice platform supports for your setup, and test it, before launch.</li>
<li><strong>Winter demand.</strong> Heating and plumbing calls spike in cold snaps, which is when a line that answers ten calls at once pays for itself.</li>
</ul>`,
      },
      {
        h2: "What we set up for Canadian industries",
        html: `<ul>
<li><strong>HVAC and plumbing:</strong> no-heat and frozen pipe calls triaged, booked and escalated to the on-call tech. See the <a href="/ai-receptionist/hvac">HVAC phone answering service</a> and the <a href="/ai-receptionist/plumbers">AI receptionist for plumbers</a>.</li>
<li><strong>Contractors and renovators:</strong> estimate requests booked with project scope and postal code. See the <a href="/ai-receptionist/contractors">contractor answering service</a>.</li>
<li><strong>Real estate teams:</strong> buyer and seller calls qualified and routed to the right agent.</li>
<li><strong>Law firms and clinics:</strong> intake and booking only. The agent gives no legal or medical advice. See the <a href="/answering-service/law-firms">answering service for law firms</a>.</li>
</ul>`,
      },
      {
        h2: "Canadian rules to know",
        html: `<p>This is a general overview, not legal advice; confirm the current rules with your own adviser.</p>
<ul>
<li><strong>Answering inbound calls</strong> is the main job, and the caller chose to phone you.</li>
<li><strong>Outbound telemarketing calls</strong> must respect the <a href="https://lnnte-dncl.gc.ca/" ${EXT}>National Do Not Call List</a>, which the CRTC oversees. The CRTC's rules also set calling hours: 9:00 am to 9:30 pm on weekdays and 10:00 am to 6:00 pm on weekends, in the time zone of the person called. We set those windows in the dialer.</li>
<li><strong>Marketing texts and emails</strong> need consent, sender identification and an unsubscribe option under Canada's anti-spam law, CASL. Our forms store consent with a timestamp.</li>
<li><strong>Recordings and transcripts</strong> contain personal information, so callers are told the call is recorded. Federal privacy law applies, and Quebec has its own stricter privacy law.</li>
</ul>`,
      },
      {
        h2: "Pricing for Canadian businesses",
        html: pricing("Canadian businesses", "Canadian dollars"),
      },
      {
        h2: "Our Canadian experience, stated plainly",
        html: `<p>Most of our published case studies are US businesses, with some in Canada, the UK and Australia. We do not present US figures as Canadian results. Because Canada and the US share a numbering plan and many of the same trade and software habits, the US system carries over closely; we adapt the time zones, postal codes, language and consent text. We have a city page for <a href="/ai-answering-service/toronto">Toronto</a>. The <a href="/ai-answering-service">AI answering service</a> page covers the full service.</p>`,
      },
    ],
    proof: PROOF,
    faqs: [
      { q: "Can the AI answer calls in French?", a: "French is available on current voice platforms, and quality depends on the platform and the accent. Tell us on the kickoff call that you need French, and we will confirm what your setup supports and test real calls before launch. If a caller is not understood, the call transfers to your team." },
      { q: "Can I keep my Canadian phone number?", a: "Yes. You keep your existing local or toll-free number and forward missed or after-hours calls to the AI. Customers call the same number as always. If you want a second number to track adverts or a specific campaign, we can add one during setup." },
      { q: "Does it handle several provinces and time zones?", a: "Yes. The agent asks for the postal code early, checks it against the areas you serve and books in that location's local time. A company based in Ontario can take bookings in Alberta or Nova Scotia without the times being wrong, and out-of-area callers are told politely." },
      { q: "Is the price in Canadian dollars?", a: "Builds are priced in US dollars: $999, $1,499 or $1,999 as a one-time fee. Your card or bank converts the payment to Canadian dollars at the rate on the day. Call minutes are billed by the voice platform, and we do not charge a monthly fee for the answering service." },
      { q: "Does it comply with CASL and the Do Not Call List?", a: "The system is built to support compliance: consent is captured and stored with a timestamp, calling windows are set to the permitted hours, and unsubscribes are honored. You remain responsible for how your business uses it, so confirm your obligations with your own legal adviser. This is general information only." },
    ],
    related: ["/ai-answering-service", "/ai-answering-service/deutschland", "/ai-answering-service/toronto", "/ai-answering-service/united-kingdom", "/ai-answering-service/australia", "/ai-receptionist/hvac", "/ai-receptionist/contractors", "/after-hours-answering-service", "/ai-answering-service/germany", "/ai-answering-service/uae"],
    parent: PILLAR,
    updated: "2026-12-19",
  },
  {
    path: "/ai-answering-service/germany",
    kind: "location",
    keyword: "answering service germany",
    serviceType: "AI answering service",
    area: { name: "Germany", type: "Country" },
    alternates: GERMANY_HREFLANG,
    title: "AI Answering Service Germany: Calls Answered 24/7",
    description: "AI answering service for businesses in Germany: calls answered 24/7 in German or English and appointments booked, set up around German consent rules.",
    eyebrow: "Germany",
    h1: "AI Answering Service for Businesses in Germany",
    intro:
      "Looking for an <strong>answering service in Germany</strong> for a business that takes calls in German, English or both? Our AI answering service picks up every call in Central European time, answers common questions, books the appointment into your calendar and sends your team a summary. It suits international companies with German customers and German firms that want calls covered after hours. We work in English, the build is a one-time fee, and most setups are live within 5 to 10 business days. <a href=\"/ai-answering-service/deutschland\" hreflang=\"de\" lang=\"de\">Diese Seite auf Deutsch lesen</a>.",
    quick: {
      q: "How does an AI answering service work for a business in Germany?",
      a: "You forward missed or after-hours calls from your German number to the AI. It answers at once, follows your script in the language you choose, books the appointment in Central European time and sends a summary. Calls that need a person are transferred. Recording and outbound calls are set up around German consent rules.",
    },
    sections: [
      {
        h2: "What is different about Germany",
        html: `<ul>
<li><strong>Language and tone.</strong> German callers expect the formal "Sie" and a clear, direct style. We write the script in English with you, have it translated, and test German calls with native speakers before launch. Voice quality in German varies by platform, so we confirm what your setup supports first.</li>
<li><strong>One time zone.</strong> The agent follows Central European Time and the summer clock change.</li>
<li><strong>Your number stays the same.</strong> German landline and mobile numbers under country code +49 can forward to the AI.</li>
<li><strong>Privacy expectations are high.</strong> Callers and regulators take data protection seriously, so consent and recording are designed in from the start.</li>
</ul>`,
      },
      {
        h2: "German rules to know",
        html: `<p>This is a general overview, not legal advice. German law in this area is strict, so have your own adviser review the setup.</p>
<ul>
<li><strong>Answering inbound calls</strong> is the core of the service, and the caller chose to ring you.</li>
<li><strong>Advertising calls to consumers</strong> need the person's prior express consent under the Act against Unfair Competition. The <a href="https://www.bundesnetzagentur.de/" ${EXT}>Bundesnetzagentur</a> handles complaints about unlawful telephone advertising and can issue fines. We only configure follow-up calls for contacts with recorded consent.</li>
<li><strong>Recording a call</strong> generally needs the consent of the people on it. By default we can run the agent without audio recording and keep only the booking details.</li>
<li><strong>Personal data</strong> is covered by the GDPR. Ask where recordings and transcripts are stored, which AI providers process them and how long they are kept; we answer those questions in writing for your setup.</li>
</ul>`,
      },
      {
        h2: "Who it suits in Germany",
        html: `<ul>
<li><strong>International companies with German customers</strong> that need calls answered in German without a local office.</li>
<li><strong>Trades and home services:</strong> heating, plumbing and electrical firms that miss calls on site. The call flow is the one behind our <a href="/ai-receptionist/hvac">HVAC answering service</a>.</li>
<li><strong>Practices and clinics:</strong> appointment booking and rescheduling only, with no medical advice.</li>
<li><strong>Real estate and professional firms:</strong> enquiry intake and callbacks booked. See the <a href="/ai-receptionist">AI receptionist</a> page.</li>
</ul>`,
      },
      {
        h2: "Pricing for businesses in Germany",
        html: pricing("businesses in Germany", "euros"),
      },
      {
        h2: "Our German experience, stated plainly",
        html: `<p>We have not published a German client result, and we will not present US numbers as German ones. Most of our published case studies are US businesses, with some in Canada, the UK and Australia. Our team works with you in English. If you need a German-speaking project contact or German contracts, say so on the first call so we can tell you honestly whether we are the right fit. The <a href="/ai-answering-service">AI answering service</a> page explains the full service.</p>`,
      },
    ],
    proof: PROOF,
    faqs: [
      { q: "Can the AI answer calls in German?", a: "German voices are available on current voice platforms, and quality depends on the platform and on how names and numbers are pronounced. We confirm what your setup supports, translate the script and test calls with native German speakers before any real caller hears it. Unclear calls transfer to your team." },
      { q: "Is an AI answering service compatible with the GDPR?", a: "It can be set up with the GDPR in mind: a clear notice to callers, a limited retention period, and written answers on where data is stored and who processes it. Whether your specific use is compliant is a legal question for your data protection adviser. This is general information only." },
      { q: "Can it make outbound sales calls in Germany?", a: "Only with care. Advertising calls to consumers need prior express consent under German law, so we configure outbound calls only for contacts whose consent is recorded, such as someone who asked for a callback. Cold calling consumers is not something we set up for the German market." },
      { q: "Do you work in German?", a: "Our team works in English. The agent itself can be configured in German, and the script is translated and tested with native speakers. If you need a German-speaking project manager or contracts in German, tell us on the first call so we can say plainly whether we fit." },
      { q: "Is the price in euros?", a: "Builds are priced in US dollars: $999, $1,499 or $1,999 as a one-time fee. Your card or bank converts the payment to euros at the rate on the day. Call minutes are billed by the voice platform at its usage rates, and we charge no monthly fee." },
    ],
    related: ["/ai-answering-service", "/ai-answering-service/united-kingdom", "/ai-answering-service/uae", "/ai-receptionist", "/ai-receptionist/hvac", "/after-hours-answering-service", "/ai-answering-service/australia", "/ai-answering-service/canada"],
    parent: PILLAR,
    updated: U,
  },
  {
    path: "/ai-answering-service/uae",
    kind: "location",
    keyword: "answering service uae",
    serviceType: "AI answering service",
    area: { name: "United Arab Emirates", type: "Country" },
    title: "AI Answering Service UAE: Calls Answered 24/7",
    description: "AI answering service for UAE businesses in Dubai, Abu Dhabi and Sharjah: calls answered 24/7 in English or Arabic, with WhatsApp follow-up and bookings.",
    eyebrow: "United Arab Emirates",
    h1: "AI Answering Service for UAE Businesses",
    intro:
      "Looking for an <strong>answering service in the UAE</strong>? Funnels That Print is headquartered in Dubai, and our AI answering service covers businesses in Dubai, Abu Dhabi, Sharjah and the other emirates. It answers every call in Gulf time, in English or Arabic voices we configure and test, handles common questions, books the appointment and follows up on WhatsApp. The build is a one-time fee, and most setups are live within 5 to 10 business days.",
    quick: {
      q: "How does an AI answering service work for a UAE business?",
      a: "You forward missed or after-hours calls from your UAE number to the AI. It answers at once in English or Arabic, follows your script, books the appointment in Gulf time and sends the caller a WhatsApp confirmation. Calls that need a person are transferred to your team, with the details attached.",
    },
    sections: [
      {
        h2: "Built for how the UAE does business",
        html: `<ul>
<li><strong>WhatsApp first.</strong> Most customers expect a WhatsApp message, so every answered call can trigger a confirmation and follow-up there, using approved templates.</li>
<li><strong>English and Arabic.</strong> We configure the language per line, adapt the script and test calls with real speakers before launch, because quality varies by platform and dialect.</li>
<li><strong>One time zone, no clock change.</strong> The UAE stays on Gulf Standard Time all year, which helps when callers are overseas investors in other time zones.</li>
<li><strong>Your number stays the same.</strong> Landline and mobile numbers under country code +971 and toll-free 800 numbers can forward to the AI.</li>
</ul>`,
      },
      {
        h2: "What we set up for UAE industries",
        html: `<ul>
<li><strong>Real estate brokers:</strong> off-plan and investor enquiries answered at any hour, with budget, area and timeline captured. See <a href="/lead-generation-agency-dubai">lead generation in Dubai</a>.</li>
<li><strong>Clinics:</strong> dental, dermatology and aesthetic clinics use it to book, confirm and reschedule. No medical advice is given.</li>
<li><strong>Car rental and services:</strong> availability questions answered and bookings passed to the counter team.</li>
<li><strong>Outbound follow-up:</strong> new leads called within a minute by the <a href="/ai-voice-agent-dubai">AI voice agent</a>.</li>
</ul>`,
      },
      {
        h2: "UAE rules to know",
        html: `<p>This is a general overview, not legal advice; confirm the current rules with your own adviser.</p>
<ul>
<li><strong>Answering inbound calls</strong> is the main job, and the caller chose to ring you.</li>
<li><strong>Personal data</strong> is covered by the UAE Personal Data Protection Law, and free zones such as DIFC and ADGM have their own data protection rules.</li>
<li><strong>Marketing calls</strong> are regulated: the <a href="https://tdra.gov.ae/" ${EXT}>Telecommunications and Digital Government Regulatory Authority</a> maintains the Do Not Call Registry, and marketing calls are limited to set daytime hours. We configure calling windows and store consent with a timestamp.</li>
<li><strong>Disclosure.</strong> The agent says it is an AI assistant, and a human handover is always available.</li>
</ul>`,
      },
      {
        h2: "Pricing for UAE businesses",
        html: `<p>Builds are one-time fees in US dollars: $999 for design only, $1,499 for design, copy and full build, and $1,999 for the complete suite with the funnel, CRM, AI receptionist and automations (roughly AED 3,670, 5,505 and 7,340 at the fixed peg). Call minutes are paid directly to the voice platform at its usage rates, and there is no monthly fee from us. Full details are on the <a href="/pricing">pricing page</a>.</p>`,
      },
      {
        h2: "Our UAE experience, stated plainly",
        html: `<p>We are based in Dubai, and most of our published case studies are US businesses. We do not dress US numbers up as UAE results; we show the real figures and explain what changes in this market: WhatsApp, language, calling hours and consent wording. The <a href="/ai-answering-service">AI answering service</a> page explains the full service.</p>`,
      },
    ],
    proof: PROOF,
    faqs: [
      { q: "Can the AI answer calls in Arabic?", a: "Yes. Current voice platforms offer Arabic voices alongside English, including Gulf-sounding options. Quality differs by platform and dialect, so we configure the voice, adapt the script and test real calls with native speakers before launch. If a caller is not understood, the agent hands the call to your team." },
      { q: "Does it follow up on WhatsApp?", a: "Yes. After a call the system can send an approved WhatsApp template with the booking confirmation, and replies land in your CRM conversation view next to the call summary. Missed callers get a WhatsApp message as well, so they can continue in writing if they prefer." },
      { q: "Which emirates do you cover?", a: "All seven: Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain. The setup is remote and runs on your existing phone number, so the location of your office does not change anything. Multi-branch businesses can have a separate calendar for each branch." },
      { q: "Is the price in dirhams?", a: "Builds are priced in US dollars: $999, $1,499 or $1,999 once. Because the dirham is pegged to the dollar, that is roughly AED 3,670, 5,505 and 7,340. Call minutes are billed by the voice platform at its usage rates, and we do not charge a monthly fee." },
      { q: "Is AI call answering allowed in the UAE?", a: "Businesses can use AI to answer calls, and the same rules apply as to any business call: data protection under the PDPL, consent for marketing contact, approved calling hours and the Do Not Call Registry. This is general information, so check the current regulations with your legal adviser before launch." },
    ],
    related: ["/ai-answering-service", "/lead-generation-agency-dubai", "/ai-voice-agent-dubai", "/ai-answering-service/united-kingdom", "/ai-receptionist/real-estate", "/after-hours-answering-service", "/ai-answering-service/australia", "/ai-answering-service/canada", "/ai-answering-service/germany"],
    parent: PILLAR,
    updated: U,
  },
];
