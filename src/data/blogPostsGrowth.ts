import type { BlogPost } from "./blogPosts";
import { AUTHORS } from "./authors";

/**
 * Growth plan guides (30 Nov 2026): cost guides, a problem guide and a
 * how-to-choose guide. Rules: answer-first structure, a table or numbered
 * steps, FAQs that match the schema word for word, no em dashes, and only
 * figures already published on this site or linked to a public source.
 * Human answering service prices are from PATLive's public pricing page
 * (checked 25 Nov 2026). GoHighLevel plan prices are the ones already
 * published on this site as listed in November 2026.
 */
const PATLIVE = "https://www.patlive.com/pricing/";
const GHL = "https://www.gohighlevel.com/pricing";
const D = "2026-11-30";

export const GROWTH_POSTS: BlogPost[] = [
  {
    slug: "answering-service-cost",
    metaTitle: "How Much Does an Answering Service Cost?",
    metaDescription: "How much does an answering service cost? Per-minute, per-call and flat pricing explained, with published human prices, AI usage costs and fees to check.",
    keyTakeaways: [
      "Answering services are priced three ways: per minute on a monthly plan, per call, or a flat fee. Per-minute plans are the most common for human services.",
      "PATLive, a fully human, US-based service, lists $99 a month for 50 minutes, $189 for 100, $349 for 200, $479 for 300 and $759 for 500 as of November 2026.",
      "An AI answering service costs a one-time build plus usage. Our build is part of the $1,999 complete suite and call minutes usually run $0.10 to $0.25 each.",
      "The fees to check on any quote are extra-minute rates, how minutes are rounded, setup fees and charges for after-hours or holiday calls.",
    ],
    title: "How Much Does an Answering Service Cost?",
    headline: "The three pricing models, what a human service publishes, what AI costs for the same call volume, and the fees to look for before you sign.",
    excerpt: "Answering service prices are hard to compare because providers bill in different units. This guide explains per-minute, per-call and flat pricing, shows one provider's published plans next to AI usage costs, and lists the fees that change the real monthly bill.",
    category: "AI & Automation",
    author: AUTHORS.rahul,
    publishedAt: D,
    updatedAt: D,
    readTime: "7 min read",
    image: "/img/blog/speed-to-lead-automation.jpg",
    imageAlt: "Sales rep answering a new lead call on her phone next to a CRM pipeline dashboard with a 42-second response timer",
    keywords: [
      "how much does an answering service cost",
      "answering service cost",
      "answering service pricing",
      "ai answering service cost",
      "answering service cost per minute",
    ],
    metrics: [
      { label: "Human plan", value: "$349", sub: "PATLive, 200 minutes a month" },
      { label: "AI usage", value: "$20 to $50", sub: "for the same 200 minutes" },
      { label: "AI build", value: "$1,999", sub: "complete suite, one-time" },
      { label: "Setup time", value: "5 to 10 days", sub: "from kickoff to live" },
    ],
    toc: [
      { id: "short-answer", title: "1. How Much Does an Answering Service Cost?" },
      { id: "pricing-models", title: "2. The Three Pricing Models" },
      { id: "human-prices", title: "3. What a Human Answering Service Costs" },
      { id: "ai-prices", title: "4. What an AI Answering Service Costs" },
      { id: "hidden-fees", title: "5. Which Fees Should You Check?" },
      { id: "your-number", title: "6. How to Estimate Your Own Monthly Cost" },
      { id: "faq", title: "7. Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "How much does an answering service cost per month?",
        answer: "It depends on call volume and whether a person or AI answers. PATLive, a fully human service, lists $99 a month for 50 minutes and $349 for 200 minutes as of November 2026. With an AI answering service, 200 minutes of usage costs about $20 to $50 after a one-time build.",
      },
      {
        question: "Is an answering service charged per minute or per call?",
        answer: "Most human answering services sell monthly plans with a set number of minutes, then charge for each extra minute. Some charge per call instead, and a few offer a flat monthly fee. AI voice platforms bill per minute of talk time, usually $0.10 to $0.25, with no minimum plan.",
      },
      {
        question: "How much does an AI answering service cost?",
        answer: "An AI answering service has two costs. With us, the build is part of the $1,999 complete suite, paid once. After that, call minutes usually cost $0.10 to $0.25 each, paid to the voice platform. A business with 80 calls a month would pay roughly $20 to $50 in usage.",
      },
      {
        question: "What hidden fees do answering services charge?",
        answer: "Ask about four things: the rate for minutes above your plan, how call time is rounded, any setup or onboarding fee, and extra charges for nights, weekends or holidays. PATLive lists extra minutes at $1.79 to $2.99 depending on the plan as of November 2026, which shows how much overage can add.",
      },
      {
        question: "Is an answering service worth the cost for a small business?",
        answer: "It is worth it when missed calls cost you work. If callers who reach voicemail ring a competitor, one extra booked job a month often covers the bill. If you get only a few calls a week and answer them all, you probably do not need one yet.",
      },
      {
        question: "Why is AI cheaper than a human answering service?",
        answer: "A human service pays staff for every minute on the phone, so the price follows labor cost. AI usage follows computing cost, which is far lower per minute, and one assistant can answer many calls at once. A person is still the better choice for sensitive or complex calls.",
      },
    ],
    related: ["ai-receptionist-cost", "ai-receptionist-vs-virtual-receptionist", "business-calls-going-to-voicemail"],
    contentHtml: `
<section id="short-answer">
  <h2>1. How Much Does an Answering Service Cost?</h2>
  <p>An <strong>answering service costs</strong> from about $99 a month for a small human-answered plan to several hundred dollars for higher call volume. PATLive, a fully human service, lists $349 a month for 200 minutes as of November 2026. An AI answering service costs a one-time build plus roughly $0.10 to $0.25 per minute of talk time.</p>
  <p>If you want the service rather than the guide, see our <a href="/ai-answering-service">AI answering service</a> page or the full <a href="/pricing">pricing</a>.</p>
</section>

<section id="pricing-models">
  <h2>2. The Three Pricing Models</h2>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr><th>Model</th><th>How you are billed</th><th>Suits</th><th>Watch for</th></tr></thead>
      <tbody>
        <tr><td>Per minute</td><td>A monthly plan with a set number of minutes, then a rate for each extra minute</td><td>Steady call volume</td><td>Overage rates and rounding</td></tr>
        <tr><td>Per call</td><td>A fee for each call answered, whatever its length</td><td>Short, simple calls</td><td>What counts as a call, including wrong numbers</td></tr>
        <tr><td>Flat fee</td><td>One monthly price for a stated level of service</td><td>Predictable budgets</td><td>Fair-use limits in the terms</td></tr>
      </tbody>
    </table>
  </div>
  <p>Per-minute plans are the most common for human services. AI voice platforms also bill per minute, but with no monthly plan to buy first.</p>
</section>

<section id="human-prices">
  <h2>3. What a Human Answering Service Costs</h2>
  <p>Few providers publish their prices. PATLive does, which makes it a useful reference. These plans are from <a href="${PATLIVE}" rel="nofollow noopener" target="_blank">PATLive's pricing page</a> as listed in November 2026.</p>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr><th>Plan minutes a month</th><th>Monthly price</th><th>Price per included minute</th></tr></thead>
      <tbody>
        <tr><td>50</td><td>$99</td><td>$1.98</td></tr>
        <tr><td>100</td><td>$189</td><td>$1.89</td></tr>
        <tr><td>200</td><td>$349</td><td>$1.75</td></tr>
        <tr><td>300</td><td>$479</td><td>$1.60</td></tr>
        <tr><td>500</td><td>$759</td><td>$1.52</td></tr>
      </tbody>
    </table>
  </div>
  <p>The last column is our own division of price by minutes. Extra minutes are listed at $1.79 to $2.99 depending on the plan. This is one provider, not a market average, so get a current quote from any service you are considering.</p>
</section>

<section id="ai-prices">
  <h2>4. What an AI Answering Service Costs</h2>
  <p>AI is priced differently: you pay once for the build, then for the minutes used.</p>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr><th>Minutes a month</th><th>Human plan (PATLive)</th><th>AI usage at $0.10 to $0.25 per minute</th></tr></thead>
      <tbody>
        <tr><td>50</td><td>$99</td><td>$5 to $12.50</td></tr>
        <tr><td>100</td><td>$189</td><td>$10 to $25</td></tr>
        <tr><td>200</td><td>$349</td><td>$20 to $50</td></tr>
        <tr><td>500</td><td>$759</td><td>$50 to $125</td></tr>
      </tbody>
    </table>
  </div>
  <p>The AI column is usage only. Our build is part of the $1,999 complete suite, a one-time price that also covers the funnel, CRM and follow-up automations. There is no monthly fee from us. A person is still the better choice for sensitive or complex calls, and many businesses use both. For how the two differ on the call itself, see <a href="/blog/ai-receptionist-vs-virtual-receptionist">AI receptionist vs virtual receptionist</a>.</p>
</section>

<section id="hidden-fees">
  <h2>5. Which Fees Should You Check?</h2>
  <ul>
    <li><strong>Overage rate.</strong> The price of each minute above your plan. It is usually higher than the included rate.</li>
    <li><strong>Rounding.</strong> Whether call time is billed by the second, in six-second steps or rounded up to the full minute.</li>
    <li><strong>Setup fee.</strong> Some services charge to write the script and set up the account.</li>
    <li><strong>After-hours and holiday rates.</strong> Ask whether nights, weekends and holidays cost more. Night coverage is covered on our <a href="/after-hours-answering-service">after hours answering service</a> page.</li>
    <li><strong>Extras.</strong> Appointment booking, call transfers and text messages are sometimes add-ons.</li>
    <li><strong>Contract length.</strong> Monthly terms are easier to leave than annual ones.</li>
  </ul>
</section>

<section id="your-number">
  <h2>6. How to Estimate Your Own Monthly Cost</h2>
  <ol>
    <li><strong>Count last month's calls</strong> from your phone bill or call log, including missed and after-hours calls.</li>
    <li><strong>Estimate the minutes.</strong> A booking call usually takes two to three minutes. Multiply calls by 2.5.</li>
    <li><strong>Price it both ways.</strong> Find the human plan that covers your minutes, and multiply the same minutes by $0.10 and $0.25 for AI usage.</li>
    <li><strong>Add the one-time cost.</strong> Include any setup fee for a human service and the build for AI.</li>
    <li><strong>Compare with one booked job.</strong> If one extra job a month is worth more than the bill, the service pays for itself.</li>
  </ol>
  <p>Example: 120 calls a month at 2.5 minutes each is 300 minutes. That is the $479 PATLive plan, or about $30 to $75 in AI usage. You can model the return with the <a href="/tools/ai-voice-agent-roi-calculator">AI voice agent ROI calculator</a>.</p>
</section>
`,
  },
  {
    slug: "business-calls-going-to-voicemail",
    metaTitle: "Why Business Calls Go to Voicemail and How to Fix It",
    metaDescription: "Business calls going to voicemail? Check seven causes in order: call forwarding, ring time, do not disturb, busy lines and closed hours. A fix for each.",
    keyTakeaways: [
      "Calls reach voicemail for two kinds of reason: a phone setting sends them there, or nobody is free to answer.",
      "Settings to check first: call forwarding, do not disturb, ring time before voicemail, spam filters and business-hours rules.",
      "If the settings are right, the cause is capacity: one line, a busy team, or calls outside opening hours.",
      "The fixes for capacity are a ring group, missed-call text-back, or an answering service that picks up when your team cannot.",
    ],
    title: "Why Business Calls Go to Voicemail and How to Fix It",
    headline: "Seven common causes, how to test for each one in a few minutes, and what to do when the real problem is that nobody is free to answer.",
    excerpt: "When callers keep landing in voicemail, the cause is either a setting or a capacity problem. This guide walks through the checks in order, gives a fix for each cause, and explains when an answering service is the right answer.",
    category: "AI & Automation",
    author: AUTHORS.gaurav,
    publishedAt: D,
    updatedAt: D,
    readTime: "6 min read",
    image: "/img/blog/ai-calling-for-lead-generation.jpg",
    imageAlt: "Smartphone on a desk showing an active AI voice call with an appointment booked notification, next to a headset and a laptop calendar",
    keywords: [
      "business calls going to voicemail",
      "why do my calls go straight to voicemail",
      "calls going to voicemail",
      "missed business calls",
      "missed call text back",
    ],
    metrics: [
      { label: "Causes", value: "7", sub: "checked in order" },
      { label: "First check", value: "Forwarding", sub: "and do not disturb" },
      { label: "AI usage", value: "$0.10 to $0.25", sub: "per minute answered" },
      { label: "Setup time", value: "5 to 10 days", sub: "for an AI receptionist" },
    ],
    toc: [
      { id: "short-answer", title: "1. Why Do Business Calls Go to Voicemail?" },
      { id: "causes", title: "2. Seven Common Causes and Their Fixes" },
      { id: "test", title: "3. How to Test Your Own Line" },
      { id: "capacity", title: "4. What If Nobody Is Free to Answer?" },
      { id: "answering-service", title: "5. When Does an Answering Service Help?" },
      { id: "faq", title: "6. Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "Why do my business calls go straight to voicemail without ringing?",
        answer: "The usual causes are unconditional call forwarding, do not disturb mode, a business-hours rule that treats the office as closed, or the phone being offline. Check those settings first on the device and in your phone provider's dashboard, then place a test call from another number.",
      },
      {
        question: "How many rings before a business call goes to voicemail?",
        answer: "That depends on the ring time set by your phone provider, and you can usually change it. If callers reach voicemail before your team can pick up, increase the ring time or add a ring group so the call rings several phones at once.",
      },
      {
        question: "How do I stop missing business calls when I am on a job?",
        answer: "You have three options. Ring a second person through a ring group, send an automatic text when a call is missed so the caller can reply, or forward unanswered calls to an answering service or AI receptionist that books the job while you keep working.",
      },
      {
        question: "What is missed-call text-back?",
        answer: "Missed-call text-back sends the caller a text within seconds of an unanswered call, for example asking how you can help. The caller can reply by text instead of leaving a voicemail, which keeps the conversation going until someone on your team is free.",
      },
      {
        question: "Is voicemail bad for a business?",
        answer: "Voicemail is better than an unanswered line, but it puts the work on the caller. Someone comparing providers can simply call the next one. If new customers usually reach you by phone, answering live or replying by text within a minute protects more of those jobs.",
      },
      {
        question: "When should I use an answering service instead of voicemail?",
        answer: "Use one when the settings are correct and calls still go unanswered because your team is busy or closed. An AI answering service picks up on the first ring, books routine callers into your calendar and transfers urgent calls, at about $0.10 to $0.25 per minute of talk time.",
      },
    ],
    related: ["answering-service-cost", "ai-receptionist-vs-virtual-receptionist", "speed-to-lead-statistics"],
    contentHtml: `
<section id="short-answer">
  <h2>1. Why Do Business Calls Go to Voicemail?</h2>
  <p><strong>Business calls go to voicemail</strong> for one of two reasons. Either a setting sends them there, such as call forwarding, do not disturb, a short ring time or a business-hours rule, or nobody is free to answer because the line is busy, the team is on a job or the office is closed. Check the settings first, then fix capacity.</p>
  <p>If the cause is capacity, an <a href="/ai-answering-service">AI answering service</a> picks up the calls your team cannot.</p>
</section>

<section id="causes">
  <h2>2. Seven Common Causes and Their Fixes</h2>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr><th>Cause</th><th>How it shows up</th><th>Fix</th></tr></thead>
      <tbody>
        <tr><td>Call forwarding is on</td><td>Calls skip your phone and go to voicemail or another number</td><td>Turn off unconditional forwarding in the phone settings or with your carrier</td></tr>
        <tr><td>Do not disturb or focus mode</td><td>The phone does not ring during set hours</td><td>Turn it off for work hours or allow calls from all numbers</td></tr>
        <tr><td>Ring time is too short</td><td>Voicemail answers after two or three rings</td><td>Lengthen the ring time with your provider</td></tr>
        <tr><td>Business-hours rule</td><td>Calls go to voicemail at times you are open</td><td>Correct the hours and time zone in your phone system</td></tr>
        <tr><td>Spam or unknown-caller filter</td><td>New customers never get through, known contacts do</td><td>Turn off silence-unknown-callers on the business line</td></tr>
        <tr><td>One line, already in use</td><td>A second caller hears voicemail while you are on a call</td><td>Add call waiting, a ring group or overflow forwarding</td></tr>
        <tr><td>Nobody is free</td><td>The phone rings out during jobs, lunch or after closing</td><td>Missed-call text-back or an answering service</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section id="test">
  <h2>3. How to Test Your Own Line</h2>
  <ol>
    <li><strong>Call from a number that is not in your contacts.</strong> This shows what a new customer hears.</li>
    <li><strong>Count the rings</strong> before voicemail answers.</li>
    <li><strong>Call while the line is in use.</strong> Does the second call ring, wait or drop to voicemail?</li>
    <li><strong>Call after closing time</strong> and on a weekend.</li>
    <li><strong>Listen to your greeting.</strong> Does it say who you are and what happens next?</li>
    <li><strong>Check the log.</strong> Compare missed calls with returned calls for the last two weeks.</li>
  </ol>
  <p>If steps 1 to 4 behave as you expect, the settings are fine and the problem is capacity.</p>
</section>

<section id="capacity">
  <h2>4. What If Nobody Is Free to Answer?</h2>
  <p>This is the common case for trades and small offices: the person who should answer is on a roof, with a patient or on another call. There are three practical fixes, from simplest to most complete.</p>
  <ol>
    <li><strong>Ring group.</strong> Unanswered calls ring a second and third phone.</li>
    <li><strong>Missed-call text-back.</strong> The caller gets a text within seconds and can reply instead of leaving a voicemail. This is part of our <a href="/speed-to-lead">speed to lead</a> setup.</li>
    <li><strong>Answering service.</strong> Calls that nobody picks up forward to a person or an AI receptionist who answers, books and transfers.</li>
  </ol>
</section>

<section id="answering-service">
  <h2>5. When Does an Answering Service Help?</h2>
  <p>An answering service helps when calls are worth money and you cannot add staff to answer them. An <a href="/ai-receptionist">AI receptionist</a> answers on the first ring at any hour, books routine callers into your calendar and transfers urgent calls to you. Our build is part of the $1,999 complete suite, usage is usually $0.10 to $0.25 per minute, and setup takes 5 to 10 business days. For nights and weekends see the <a href="/after-hours-answering-service">after hours answering service</a> page, and for prices see the <a href="/blog/answering-service-cost">answering service cost guide</a>.</p>
  <p>It does not help if the cause is a setting. Fix forwarding, ring time and filters first, because an answering service cannot receive calls that never ring through.</p>
</section>
`,
  },
  {
    slug: "gohighlevel-pricing",
    metaTitle: "GoHighLevel Pricing: $97, $297 or $497 a Month Explained",
    metaDescription: "GoHighLevel pricing explained: Starter $97, Unlimited $297 and Agency Pro $497 a month, plus usage fees and setup costs. Book a GoHighLevel strategy call.",
    keyTakeaways: [
      "As listed in November 2026, GoHighLevel has three plans: Starter at $97 a month, Unlimited at $297 a month and Agency Pro at $497 a month.",
      "Usage is billed on top of every plan: SMS, calls, email and AI features are charged as you use them.",
      "A single business usually needs Starter. Agencies with several client accounts need Unlimited, and agencies that resell the software need Agency Pro with SaaS mode.",
      "The software price does not include setup. Our GoHighLevel builds are a one-time $999 to $1,999 and are live in 5 to 10 business days.",
    ],
    title: "GoHighLevel (Go High Level) Pricing: Plans, Usage Fees and Which Plan to Choose",
    headline: "What each plan costs, what is billed on top, how to pick a plan, and what a done-for-you setup adds to the bill.",
    excerpt: "GoHighLevel's plan price is only part of what you pay. This guide lists the three plans as published, explains the usage fees that sit on top, and gives a simple rule for choosing between Starter, Unlimited and Agency Pro.",
    category: "Funnel Architecture",
    author: AUTHORS.gaurav,
    publishedAt: D,
    updatedAt: "2026-12-28",
    readTime: "6 min read",
    image: "/img/blog/gohighlevel-review.jpg",
    imageAlt: "GoHighLevel style dashboard on a laptop showing a pipeline board, a conversations inbox and a workflow builder side by side",
    keywords: [
      "gohighlevel pricing",
      "go high level pricing",
      "gohighlevel cost",
      "gohighlevel plans",
      "how much does gohighlevel cost",
      "gohighlevel agency pro pricing",
    ],
    metrics: [
      { label: "Starter", value: "$97", sub: "a month" },
      { label: "Unlimited", value: "$297", sub: "a month" },
      { label: "Agency Pro", value: "$497", sub: "a month, with SaaS mode" },
      { label: "Our setup", value: "$999 to $1,999", sub: "one-time build" },
    ],
    toc: [
      { id: "short-answer", title: "1. How Much Does GoHighLevel Cost?" },
      { id: "plans", title: "2. The Three Plans Compared" },
      { id: "usage", title: "3. What Is Billed on Top of the Plan?" },
      { id: "which-plan", title: "4. Which GoHighLevel Plan Do You Need?" },
      { id: "setup-cost", title: "5. What Does Setup Cost?" },
      { id: "alternatives", title: "6. How Does It Compare with Other Tools?" },
      { id: "faq", title: "7. Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "How much does GoHighLevel cost per month?",
        answer: "As listed in November 2026, GoHighLevel Starter is $97 a month, Unlimited is $297 a month and Agency Pro is $497 a month. Usage for SMS, calls, email and AI features is billed on top. Check GoHighLevel's own pricing page before you buy, because plan prices can change.",
      },
      {
        question: "Which GoHighLevel plan is best for a single business?",
        answer: "A single business usually needs the Starter plan at $97 a month. It covers one company's funnels, CRM, calendar and automation. The higher plans matter when you manage several client accounts or want to resell the software under your own brand.",
      },
      {
        question: "What is the difference between Unlimited and Agency Pro?",
        answer: "Unlimited at $297 a month is built for agencies running many client sub-accounts and adds a branded desktop app on your own domain. Agency Pro at $497 a month adds SaaS mode, which lets you sell the software to clients as your own product at your own prices.",
      },
      {
        question: "Are there extra costs on top of the GoHighLevel plan?",
        answer: "Yes. SMS, phone calls, email sending and AI features are billed by usage on every plan. The amount depends on how many messages and calls your workflows send, so a business with heavy follow-up pays more than one with a few leads a week.",
      },
      {
        question: "How much does it cost to have GoHighLevel set up for me?",
        answer: "Our GoHighLevel builds are a one-time $999 to $1,999, depending on scope. The $1,999 complete suite covers funnels, pipelines, email and SMS workflows, booking and reminders, the AI voice booking agent and tracking. Most builds are live in 5 to 10 business days, inside your own account.",
      },
      {
        question: "Is GoHighLevel cheaper than ClickFunnels or HubSpot?",
        answer: "GoHighLevel Starter and ClickFunnels Launch are both listed at $97 a month as of November 2026, but GoHighLevel includes the CRM, SMS and calendar. HubSpot Marketing Hub Professional runs around $890 a month. Total cost depends on usage and on the tools each one replaces.",
      },
    ],
    related: ["gohighlevel-review", "gohighlevel-vs-clickfunnels-lead-generation-2026", "best-funnel-builder-2026"],
    contentHtml: `
<section id="short-answer">
  <h2>1. How Much Does GoHighLevel Cost?</h2>
  <p><strong>GoHighLevel pricing</strong> starts at $97 a month for Starter, then $297 for Unlimited and $497 for Agency Pro, as listed in November 2026. SMS, calls, email and AI features are billed on top by usage. A single business usually needs Starter; agencies with client accounts need Unlimited or Agency Pro.</p>
  <p>Plan prices can change, so confirm them on <a href="${GHL}" rel="nofollow noopener" target="_blank">GoHighLevel's pricing page</a>. If you want the account built for you, see our <a href="/gohighlevel-agency">GoHighLevel agency</a> page.</p>
</section>

<section id="plans">
  <h2>2. The Three Plans Compared</h2>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr><th>Plan</th><th>Price a month</th><th>Built for</th><th>Branding</th></tr></thead>
      <tbody>
        <tr><td>Starter</td><td>$97</td><td>One business</td><td>Limited branding</td></tr>
        <tr><td>Unlimited</td><td>$297</td><td>Agencies with several client sub-accounts</td><td>Branded desktop app on your own domain</td></tr>
        <tr><td>Agency Pro</td><td>$497</td><td>Agencies that resell the software</td><td>SaaS mode: sell it as your own software at your own prices</td></tr>
      </tbody>
    </table>
  </div>
  <p>All three include the funnel builder, CRM, calendar and workflow automation. The difference is how many businesses you run in the account and how far you can rebrand it.</p>
</section>

<section id="usage">
  <h2>3. What Is Billed on Top of the Plan?</h2>
  <ul>
    <li><strong>SMS.</strong> Each text sent by a workflow or a person.</li>
    <li><strong>Calls.</strong> Minutes on inbound and outbound calls made through the account.</li>
    <li><strong>Email.</strong> Sending is metered.</li>
    <li><strong>AI features.</strong> Conversation and voice AI are billed by use. For voice, our deployments usually run $0.10 to $0.25 per minute of talk time.</li>
  </ul>
  <p>Usage follows your lead volume. A business that texts every new lead within a minute and sends reminders before each appointment will pay more in usage than one sending a few emails a week, and will usually book more calls. That trade is explained on our <a href="/speed-to-lead">speed to lead</a> page.</p>
</section>

<section id="which-plan">
  <h2>4. Which GoHighLevel Plan Do You Need?</h2>
  <ol>
    <li><strong>You run one business.</strong> Choose Starter at $97 a month.</li>
    <li><strong>You run an agency with several clients.</strong> Choose Unlimited at $297 a month, so each client has a sub-account.</li>
    <li><strong>You want to sell the software as your own product.</strong> Choose Agency Pro at $497 a month for SaaS mode. Our <a href="/gohighlevel-white-label">GoHighLevel white label</a> page covers how that works.</li>
  </ol>
  <p>If you are not sure the platform is right at all, read our <a href="/blog/gohighlevel-review">GoHighLevel review</a> first.</p>
</section>

<section id="setup-cost">
  <h2>5. What Does Setup Cost?</h2>
  <p>The plan gives you the software, not a working system. Someone still has to build the funnels, pipelines, calendars and workflows. You can do it yourself, hire a freelancer, or use a done-for-you build. Our <a href="/compare/funnel-agency-vs-freelancer">funnel agency vs freelancer comparison</a> covers what a GoHighLevel expert costs each way.</p>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr><th>Our package</th><th>Price</th><th>What is built</th></tr></thead>
      <tbody>
        <tr><td>Design only</td><td>$999 one-time</td><td>Funnel design, desktop and mobile layouts, developer handoff</td></tr>
        <tr><td>Design, copy and build</td><td>$1,499 one-time</td><td>Design, copy and the full build, with 14 days of QA</td></tr>
        <tr><td>Complete suite</td><td>$1,999 one-time</td><td>Everything above plus CRM pipelines, email and SMS workflows, booking, AI voice booking agent, tracking and 30 days of support</td></tr>
      </tbody>
    </table>
  </div>
  <p>Builds are done inside your own account and are usually live in 5 to 10 business days. See the full <a href="/pricing">pricing</a>, or talk to a <a href="/gohighlevel-agency">GoHighLevel expert</a> about an account you already have.</p>
</section>

<section id="alternatives">
  <h2>6. How Does It Compare with Other Tools?</h2>
  <p>As of November 2026, ClickFunnels Launch is also listed at $97 a month, and HubSpot Marketing Hub Professional runs around $890 a month. ClickFunnels is the stronger checkout for product funnels. GoHighLevel includes the CRM, SMS and calendar that booked-call businesses need. Our comparisons go deeper: <a href="/blog/gohighlevel-vs-clickfunnels-lead-generation-2026">GoHighLevel vs ClickFunnels</a>, <a href="/compare/gohighlevel-vs-hubspot">GoHighLevel vs HubSpot</a> and <a href="/compare/gohighlevel-alternatives">GoHighLevel alternatives</a>.</p>
</section>
`,
  },
  {
    slug: "how-to-choose-an-answering-service",
    metaTitle: "How to Choose an Answering Service: 8 Checks",
    metaDescription: "How to choose an answering service: eight checks on who answers, booking, hours, pricing, transfers, reporting and contract terms, with questions to ask.",
    keyTakeaways: [
      "Start with what you need on the call: a message taken, an appointment booked, or an emergency routed. That decides human, AI or both.",
      "Compare prices on the same call volume. Count last month's minutes and ask every provider to quote for that number, including overage.",
      "Test before you sign: call the provider's demo line at night and ask to hear how a booking and a transfer are handled.",
      "Choose AI for routine calls, bookings and volume, a person for sensitive or complex calls, and both when you get a mix.",
    ],
    title: "How to Choose an Answering Service: 8 Checks Before You Sign",
    headline: "What to decide first, the eight things to compare, the questions to ask each provider, and when AI is the better choice than a person.",
    excerpt: "Answering services look alike until you compare them on the calls you actually get. This guide gives eight checks, a question for each one, and a plain rule for choosing between a human service, an AI answering service or a mix of the two.",
    category: "AI & Automation",
    author: AUTHORS.rahul,
    publishedAt: D,
    updatedAt: D,
    readTime: "6 min read",
    image: "/img/blog/ai-appointment-setter.jpg",
    imageAlt: "Sales rep answering a new lead call on her phone next to a CRM pipeline dashboard with a 42-second response timer",
    keywords: [
      "how to choose an answering service",
      "best answering service for small business",
      "answering service checklist",
      "ai vs human answering service",
      "choose an ai answering service",
    ],
    metrics: [
      { label: "Checks", value: "8", sub: "before you sign" },
      { label: "Human plan", value: "$349", sub: "PATLive, 200 minutes a month" },
      { label: "AI usage", value: "$20 to $50", sub: "for the same 200 minutes" },
      { label: "AI setup", value: "5 to 10 days", sub: "from kickoff to live" },
    ],
    toc: [
      { id: "short-answer", title: "1. How Do You Choose an Answering Service?" },
      { id: "decide-first", title: "2. What to Decide First" },
      { id: "eight-checks", title: "3. The Eight Checks" },
      { id: "human-or-ai", title: "4. Human, AI or Both?" },
      { id: "test", title: "5. How to Test a Provider" },
      { id: "faq", title: "6. Frequently Asked Questions" },
    ],
    faqs: [
      {
        question: "What should I look for in an answering service?",
        answer: "Look at eight things: who answers, whether appointments are booked during the call, the hours covered, how many calls can be answered at once, pricing and overage, how urgent calls are transferred, what reports you receive, and the contract length. Compare every provider on the same monthly call volume.",
      },
      {
        question: "Is an AI answering service better than a human one?",
        answer: "It is better for routine calls, bookings, after-hours coverage and busy periods, because it answers every call at once and costs far less per minute. A human service is better for sensitive, emotional or complex calls. Many businesses use AI first with transfer to a person.",
      },
      {
        question: "How much should a small business pay for an answering service?",
        answer: "It depends on call volume. PATLive, a fully human service, lists $99 a month for 50 minutes and $349 for 200 minutes as of November 2026. AI usage for 200 minutes is roughly $20 to $50 after a one-time build, which in our case is part of the $1,999 complete suite.",
      },
      {
        question: "What questions should I ask an answering service before signing?",
        answer: "Ask what happens to minutes above the plan, how call time is rounded, whether nights and holidays cost more, whether the service books into your own calendar, how an urgent call is transferred if nobody answers, and whether you can leave with one month's notice.",
      },
      {
        question: "How long does it take to set up an answering service?",
        answer: "A human service can often start within days once the script is agreed. Our AI answering service usually takes 5 to 10 business days, which covers the script, the knowledge base, calendar and CRM connection, transfer rules and test calls before your line is forwarded.",
      },
      {
        question: "Can I keep my business phone number?",
        answer: "Yes, with almost every service. You keep your number and forward calls to the service, either all the time, after a set number of rings, or outside opening hours. Forwarding is set with your phone provider and can be changed or switched off at any time.",
      },
    ],
    related: ["answering-service-cost", "ai-receptionist-vs-virtual-receptionist", "business-calls-going-to-voicemail"],
    contentHtml: `
<section id="short-answer">
  <h2>1. How Do You Choose an Answering Service?</h2>
  <p>To <strong>choose an answering service</strong>, first decide what must happen on the call: a message, a booking or an emergency transfer. Then compare providers on eight points: who answers, booking, hours, capacity, price, transfers, reporting and contract. Ask each one to quote for your real monthly minutes, and test their line before you sign.</p>
  <p>If you already know you want AI, see our <a href="/ai-answering-service">AI answering service</a> page.</p>
</section>

<section id="decide-first">
  <h2>2. What to Decide First</h2>
  <ol>
    <li><strong>What should the caller leave with?</strong> A message taken, an appointment booked or a live transfer.</li>
    <li><strong>When do you miss calls?</strong> During jobs, at lunch, after closing or all day.</li>
    <li><strong>How many minutes a month?</strong> Count last month's calls and multiply by 2.5 minutes.</li>
    <li><strong>What counts as urgent?</strong> Write the rules down. Every provider will ask.</li>
  </ol>
</section>

<section id="eight-checks">
  <h2>3. The Eight Checks</h2>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr><th>Check</th><th>Question to ask</th><th>Why it matters</th></tr></thead>
      <tbody>
        <tr><td>1. Who answers</td><td>Is it a person, AI or both?</td><td>Sets the price and the kind of call it suits</td></tr>
        <tr><td>2. Booking</td><td>Can you book into my own calendar during the call?</td><td>A message still needs a callback</td></tr>
        <tr><td>3. Hours</td><td>Are nights, weekends and holidays included?</td><td>Many calls arrive after closing</td></tr>
        <tr><td>4. Capacity</td><td>What happens when several people call at once?</td><td>Hold queues lose callers</td></tr>
        <tr><td>5. Price</td><td>What is the overage rate and how is time rounded?</td><td>These change the real bill</td></tr>
        <tr><td>6. Transfers</td><td>What happens if the on-call person does not answer?</td><td>Urgent calls need a backup</td></tr>
        <tr><td>7. Reporting</td><td>Do I get a summary and recording of each call?</td><td>You need to see what was said</td></tr>
        <tr><td>8. Contract</td><td>Can I leave with one month's notice?</td><td>Monthly terms lower the risk</td></tr>
      </tbody>
    </table>
  </div>
  <p>For the price check, our <a href="/blog/answering-service-cost">answering service cost guide</a> explains the pricing models and the fees to look for.</p>
</section>

<section id="human-or-ai">
  <h2>4. Human, AI or Both?</h2>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr><th></th><th>Human answering service</th><th>AI answering service</th></tr></thead>
      <tbody>
        <tr><td>Price for 200 minutes a month</td><td>$349 (PATLive plan, November 2026)</td><td>About $20 to $50 in usage after a one-time build</td></tr>
        <tr><td>On the call</td><td>Takes a message or follows a script</td><td>Books into your live calendar</td></tr>
        <tr><td>Several calls at once</td><td>Depends on staffing</td><td>All answered at once</td></tr>
        <tr><td>Best for</td><td>Sensitive, emotional or complex calls</td><td>Routine calls, bookings, after-hours and volume</td></tr>
      </tbody>
    </table>
  </div>
  <p>The human prices are from <a href="${PATLIVE}" rel="nofollow noopener" target="_blank">PATLive's pricing page</a>. The rule we use: if most calls are bookings and simple questions, choose AI with transfer to a person. If most calls are sensitive, choose a person. If you get both, use both. Trade-specific setups are on our <a href="/ai-receptionist/plumbers">plumbing</a>, <a href="/ai-receptionist/hvac">HVAC</a>, <a href="/answering-service/law-firms">law firm</a> and <a href="/answering-service/medical-offices">medical office</a> pages.</p>
</section>

<section id="test">
  <h2>5. How to Test a Provider</h2>
  <ol>
    <li><strong>Call their demo or main line at night.</strong> Note how fast it is answered.</li>
    <li><strong>Ask for a sample booking call</strong> for a business like yours.</li>
    <li><strong>Ask to hear a transfer</strong> where the on-call person does not answer.</li>
    <li><strong>Ask for a sample call summary</strong> and where it is sent.</li>
    <li><strong>Get the quote in writing</strong> for your real minutes, with overage and any setup fee.</li>
  </ol>
  <p>With our builds, test calls are part of setup, and the line is only forwarded once you have approved how the calls sound. Packages and usage costs are on the <a href="/pricing">pricing</a> page.</p>
</section>
`,
  },
];
