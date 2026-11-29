import type { BlogPost } from "./blogPosts";
import { AUTHORS } from "./authors";

/**
 * Daily blog plan (owner request, 29 Nov 2026): one post a day, each built
 * around a buyer question in the site's lane (AI receptionist, AI answering
 * service, AI appointment setter, GoHighLevel, med spa lead generation).
 * The topic calendar is docs/daily-blog-plan.md. Rules for every post:
 * answer-first structure, a table or numbered steps, 5 to 8 FAQs, links to
 * the matching money page, no em dashes, and only figures that are already
 * published on this site or linked to a public source.
 */
const PATLIVE = "https://www.patlive.com/pricing/";

export const DAILY_POSTS: BlogPost[] = [
  {
    slug: "ai-receptionist-cost",
    metaTitle: "How Much Does an AI Receptionist Cost? 2026 Pricing",
    metaDescription: "AI receptionist cost explained: build price, per-minute usage and a comparison with a human answering service, with worked examples for small businesses.",
    keyTakeaways: [
      "An AI receptionist has two costs: a one-time build and per-minute usage. Our build is part of the $1,999 complete suite, and call minutes usually run $0.10 to $0.25 per minute, paid to the voice platform.",
      "A fully human answering service is billed by the minute on a monthly plan. PATLive lists $99 a month for 50 minutes and $349 for 200 minutes as of November 2026.",
      "At 200 minutes of calls a month, AI usage comes to about $20 to $50, against a $349 human plan. The AI also books the appointment during the call instead of taking a message.",
      "An AI receptionist pays off when missed calls cost you jobs: calls during busy hours, after-hours calls and callers who do not leave voicemail.",
    ],
    title: "How Much Does an AI Receptionist Cost? Build Price, Per-Minute Usage and a Human Comparison",
    headline: "What you pay once, what you pay per minute, how that compares with a live answering service, and how to work out your own number.",
    excerpt: "AI receptionist pricing is confusing because vendors quote it three different ways. This guide separates the build from the usage, shows the math for a small business, and compares it with the published price of a human answering service.",
    category: "AI & Automation",
    author: AUTHORS.rahul,
    publishedAt: "2026-11-29",
    updatedAt: "2026-11-29",
    readTime: "6 min read",
    image: "/img/blog/ai-calling-for-lead-generation.jpg",
    imageAlt: "Smartphone on a desk showing an active AI voice call with an appointment booked notification, next to a headset and a laptop calendar",
    keywords: [
      "how much does an ai receptionist cost",
      "ai receptionist cost",
      "ai receptionist pricing",
      "ai receptionist for small business",
      "ai receptionist vs answering service cost",
    ],
    metrics: [
      { label: "Build", value: "$1,999", sub: "complete suite, one-time" },
      { label: "Usage", value: "$0.10 to $0.25", sub: "per minute of talk time" },
      { label: "Setup time", value: "5 to 10 days", sub: "from kickoff to live" },
      { label: "Human plan", value: "$349", sub: "PATLive, 200 minutes a month" },
    ],
    toc: [
      { id: "short-answer", title: "1. How Much Does an AI Receptionist Cost?" },
      { id: "two-costs", title: "2. The Two Costs: Build and Usage" },
      { id: "vs-human", title: "3. AI Receptionist vs a Human Answering Service" },
      { id: "your-number", title: "4. How to Work Out Your Own Monthly Cost" },
      { id: "what-changes-price", title: "5. What Makes the Price Go Up or Down" },
      { id: "worth-it", title: "6. When It Is Worth It, and When It Is Not" },
      { id: "faq", title: "7. Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "How much does an AI receptionist cost per month?",
        answer: "After the one-time build, the monthly cost is the call minutes: usually $0.10 to $0.25 per minute of talk time, paid to the voice platform. A business with 200 minutes of calls a month would pay about $20 to $50 in usage.",
      },
      {
        question: "How much does it cost to set up an AI receptionist?",
        answer: "Our AI receptionist build is included in the $1,999 complete suite, a one-time price that also covers the funnel, CRM and automations. Setup takes 5 to 10 business days.",
      },
      {
        question: "Is an AI receptionist cheaper than a human receptionist?",
        answer: "For answering and booking routine calls, yes. A human answering service such as PATLive lists $349 a month for 200 minutes as of November 2026, while 200 minutes of AI usage is roughly $20 to $50. A person is still better for sensitive or complex calls.",
      },
      {
        question: "Are there hidden costs with an AI receptionist?",
        answer: "The costs to ask about are phone numbers, text messages sent as follow-up, and any monthly platform subscription. With our builds you pay those directly to the platform at its rates, and we charge no per-call fee.",
      },
      {
        question: "Can a small business afford an AI receptionist?",
        answer: "Usually yes, because the ongoing cost follows your call volume. A business with few calls pays little in usage. The question is whether missed calls cost you more than the build: one extra booked job a month often covers it.",
      },
      {
        question: "Does an AI receptionist charge per call or per minute?",
        answer: "Voice platforms bill per minute of talk time, not per call. A two-minute booking call at $0.10 to $0.25 per minute costs about $0.20 to $0.50.",
      },
    ],
    related: ["ai-appointment-setter-voice-agent-cost-setup-results", "ai-calling-for-lead-generation", "speed-to-lead-statistics"],
    contentHtml: `
<section id="short-answer">
  <h2>1. How Much Does an AI Receptionist Cost?</h2>
  <p>An <strong>AI receptionist costs</strong> a one-time build fee plus per-minute usage. With us, the build is part of the $1,999 complete suite, and call minutes usually run $0.10 to $0.25 per minute of talk time, paid directly to the voice platform. A small business with 200 minutes of calls a month pays roughly $20 to $50 a month in usage after setup.</p>
  <p>If you want the service rather than the guide, see our <a href="/ai-receptionist">AI receptionist</a> page.</p>
</section>

<section id="two-costs">
  <h2>2. The Two Costs: Build and Usage</h2>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr><th>Cost</th><th>What it covers</th><th>Amount</th><th>Paid to</th></tr></thead>
      <tbody>
        <tr><td>Build (one-time)</td><td>Call flow, script, knowledge base, calendar and CRM connection, transfer rules, test calls</td><td>Included in the $1,999 complete suite</td><td>Funnels That Print</td></tr>
        <tr><td>Usage (ongoing)</td><td>Minutes the AI spends talking to callers</td><td>Usually $0.10 to $0.25 per minute</td><td>The voice platform</td></tr>
        <tr><td>Monthly fee from us</td><td>None for the receptionist itself</td><td>$0</td><td>Not applicable</td></tr>
      </tbody>
    </table>
  </div>
  <p>The complete suite also includes the funnel, CRM pipeline and follow-up automations, so the receptionist is not a separate product bolted on. Smaller builds start at $999 (design only) and $1,499 (design, copy and full build).</p>
</section>

<section id="vs-human">
  <h2>3. AI Receptionist vs a Human Answering Service</h2>
  <p>A live answering service is the usual alternative. PATLive, a 100% human, US-based service, publishes its prices, which makes a fair comparison possible. The figures below are from <a href="${PATLIVE}" rel="nofollow noopener" target="_blank">PATLive's pricing page</a> as listed in November 2026.</p>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr><th>Monthly call volume</th><th>Human service (PATLive plan)</th><th>AI usage at $0.10 to $0.25 per minute</th></tr></thead>
      <tbody>
        <tr><td>50 minutes (about 20 calls)</td><td>$99</td><td>$5 to $12.50</td></tr>
        <tr><td>100 minutes (about 40 calls)</td><td>$189</td><td>$10 to $25</td></tr>
        <tr><td>200 minutes (about 80 calls)</td><td>$349</td><td>$20 to $50</td></tr>
        <tr><td>500 minutes (about 200 calls)</td><td>$759</td><td>$50 to $125</td></tr>
      </tbody>
    </table>
  </div>
  <p>The AI column is usage only; the build is a separate one-time cost. Price is also not the only difference. A human service takes a message or follows a script, and someone on your team still has to call back. An AI receptionist checks your live calendar and books the appointment during the call. For the full comparison see our <a href="/ai-answering-service">AI answering service</a> page.</p>
</section>

<section id="your-number">
  <h2>4. How to Work Out Your Own Monthly Cost</h2>
  <ol>
    <li><strong>Count your calls.</strong> Look at your phone bill or call log for last month, including missed and after-hours calls.</li>
    <li><strong>Estimate minutes.</strong> A booking call usually takes two to three minutes. Multiply calls by 2.5.</li>
    <li><strong>Multiply by the rate.</strong> Use $0.10 for a low estimate and $0.25 for a high one.</li>
    <li><strong>Compare with one booked job.</strong> If one extra job a month is worth more than the usage, the receptionist pays for itself.</li>
  </ol>
  <p>Example: 120 calls a month at 2.5 minutes each is 300 minutes, or about $30 to $75 a month in usage.</p>
</section>

<section id="what-changes-price">
  <h2>5. What Makes the Price Go Up or Down</h2>
  <ul>
    <li><strong>Call length.</strong> Long explanations cost more than short booking calls, so a tight script keeps usage low.</li>
    <li><strong>Call volume.</strong> Usage follows volume, which is why slow months cost less.</li>
    <li><strong>Follow-up texts.</strong> Missed-call text-back and confirmations are billed per message by the platform.</li>
    <li><strong>Number of locations.</strong> Several calendars and transfer rules take more setup.</li>
    <li><strong>Who handles the rest of the journey.</strong> Leads from forms rather than calls are worked by an <a href="/ai-appointment-setter">AI appointment setter</a>, which runs at roughly $3 to $9 per booked appointment in our deployments.</li>
  </ul>
</section>

<section id="worth-it">
  <h2>6. When It Is Worth It, and When It Is Not</h2>
  <p>It is worth it when missed calls cost you work: the phone rings while your team is on a job, a share of callers ring after hours, and people who reach voicemail do not call back. Trades are the clearest case, which is why we publish setups for <a href="/ai-receptionist/hvac">HVAC</a>, <a href="/ai-receptionist/plumbers">plumbers</a> and <a href="/ai-receptionist/contractors">contractors</a>.</p>
  <p>It is not worth it if you receive only a few calls a week and already answer all of them, or if every call needs a long conversation with a specialist. In that case a person, or a human answering service, is the better choice.</p>
</section>
`,
  },
];
