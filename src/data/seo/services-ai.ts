import type { SeoPage } from "./types";

const HUB = { name: "Services", path: "/services" };
const U = "2026-11-09";

export const AI_SERVICE_PAGES: SeoPage[] = [
  {
    path: "/ai-agents",
    kind: "service",
    keyword: "ai sales tools",
    serviceType: "AI sales tools setup",
    title: "AI Sales Tools: Voice, Chat and Booking Agents",
    description: "AI sales tools built into your CRM: voice agents that call new leads, chat agents that reply, appointment setters that book and reactivation for old leads.",
    eyebrow: "AI sales tools",
    h1: "AI sales tools that call, text and book your leads for you",
    intro:
      "<strong>AI sales tools</strong> do the repetitive parts of selling: calling new leads, answering messages, booking appointments, sending reminders and reviving old contacts. We build five of them, all wired into one CRM, as a done-for-you setup rather than another subscription to learn. This page explains what each tool does, which one to start with, what it costs to run and the rules we follow so the agents stay honest. You will also see them called AI agents for business.",
    quick: {
      q: "What are AI sales tools?",
      a: "AI sales tools are software that handle parts of the sales process for you: calling and qualifying new leads, replying to messages, booking appointments and following up. We build five AI agents inside your CRM, so they share one contact record and calendar. The builds are part of our one-time $1,999 suite and launch in 5 to 10 business days.",
    },
    features: {
      eyebrow: "What you get",
      heading: "Five AI sales tools,",
      accent: "one CRM.",
      items: [
        { icon: "phone", title: "AI outbound calling", text: "Calls each new lead within about a minute and books the qualified ones." },
        { icon: "chat", title: "AI customer service", text: "Replies to chat, SMS and DMs in seconds from answers you approve." },
        { icon: "calendar", title: "AI appointment setter", text: "Runs booking, confirmations, reminders and no-show follow-up." },
        { icon: "users", title: "AI receptionist", text: "Answers incoming calls 24/7 and books or transfers them." },
        { icon: "swap", title: "Lead reactivation", text: "Works through old leads by text and call to restart conversations." },
        { icon: "chart", title: "Reporting", text: "Speed to first contact, bookings and show rate in one dashboard." },
      ],
    },
    planner: { sell: "local" },
    sections: [
      {
        h2: "Which AI sales tools do we build?",
        html: `<ul>
<li><strong><a href="/ai-voice-agents">AI voice agent</a>:</strong> calls new leads within about a minute, qualifies them with your questions and books or transfers the good ones.</li>
<li><strong><a href="/ai-appointment-setter">AI appointment setter</a>:</strong> runs the whole booking loop by call and SMS, including confirmations, reminders and rebooking no-shows.</li>
<li><strong><a href="/ai-chat-agent">AI chat agent</a>:</strong> replies to website chat, SMS, Facebook Messenger, Instagram DMs and WhatsApp, answers questions from an approved knowledge base and books calls.</li>
<li><strong><a href="/ai-receptionist">AI receptionist</a>:</strong> answers inbound calls 24/7, texts back missed callers, books after-hours appointments and transfers urgent calls to staff. Businesses replacing a human message service can compare costs on our <a href="/ai-answering-service">AI answering service</a> page.</li>
<li><strong><a href="/lead-reactivation">Lead reactivation</a>:</strong> AI SMS and voice campaigns that work through old leads and past customers already sitting in your CRM.</li>
</ul>
<p>They are not separate products bolted together. Each one reads and writes the same contact record, so a lead who chats on Instagram, misses a call and later answers a reactivation text is one person with one history.</p>`,
      },
      {
        h2: "Which AI sales tool should you start with?",
        html: `<div class="table-wrap"><table>
<thead><tr><th>Your problem</th><th>Agent to start with</th><th>Main channel</th></tr></thead>
<tbody>
<tr><td>Form leads wait hours for a callback</td><td>AI voice agent</td><td>Outbound calls + SMS</td></tr>
<tr><td>Leads book but do not show up</td><td>AI appointment setter</td><td>SMS, email, short voice reminders</td></tr>
<tr><td>Prospects message on chat or social and wait</td><td>AI chat agent</td><td>Website chat, SMS, Messenger, Instagram, WhatsApp</td></tr>
<tr><td>The phone rings out after hours or when busy</td><td>AI receptionist</td><td>Inbound calls</td></tr>
<tr><td>Thousands of old leads nobody has contacted</td><td>Lead reactivation</td><td>Outbound SMS, then calls to responders</td></tr>
</tbody></table></div>
<p>Most clients start with one agent and add a second once the first is stable. If your problem is response time in general, read <a href="/speed-to-lead">speed to lead automation</a> first, because every agent here depends on it.</p>`,
      },
      {
        h2: "How do AI sales tools connect to your CRM?",
        html: `<p>We build on <a href="/gohighlevel-agency">GoHighLevel</a> in most cases, because calling, SMS, chat channels, calendars and the <a href="/glossary/crm-pipeline">CRM pipeline</a> live in one account. Each agent follows the same pattern:</p>
<ol>
<li><strong>Trigger:</strong> a form, an inbound call or message, a pipeline stage or a list upload starts the conversation.</li>
<li><strong>Context:</strong> the agent reads the contact record, the source and an approved knowledge base.</li>
<li><strong>Action:</strong> it books into a live calendar, tags the contact, moves the pipeline stage or hands off to a person.</li>
<li><strong>Write-back:</strong> answers, a short summary and the outcome are saved to the contact so your team sees everything.</li>
</ol>
<p>The workflows around the agents are covered on our <a href="/crm-automation">CRM automation</a> page.</p>`,
      },
      {
        h2: "How much do AI sales tools cost?",
        html: `<p>The builds are included in our $1,999 complete suite, which covers the CRM, automation, AI booking agent and tracking. Usage is billed by the platforms directly to you. Voice minutes typically run $0.10 to $0.25 per minute of talk time. In our deployments that works out to roughly $3 to $9 per booked appointment, against $40 to $120 per booking for human setters once pay is divided by bookings. Text and chat usage is billed per message or per conversation by the platform and is usually small next to voice. Model your own volume in the <a href="/tools/ai-voice-agent-roi-calculator">AI voice agent ROI calculator</a> and see the trade-offs in <a href="/compare/ai-voice-agent-vs-human-setter">AI voice agent vs human setter</a>.</p>`,
      },
      {
        h2: "Compliance rules every agent follows",
        html: `<ul>
<li><strong>AI disclosure:</strong> voice agents say they are an AI assistant in the opening lines; chat agents do not pretend to be a named human.</li>
<li><strong>Consent:</strong> outbound calls and texts only go to contacts who gave permission, with the consent source stored on the record.</li>
<li><strong>Opt-out:</strong> every text explains how to stop messages, and "stop", "unsubscribe" or "do not call" is honored immediately across channels.</li>
<li><strong>Calling hours and handoff:</strong> calls respect local time windows, and anyone who asks for a person is routed to one.</li>
</ul>
<p>These rules are summaries of good practice, not legal advice. Your counsel should confirm the rules for your industry and region.</p>`,
      },
      {
        h2: "Industry and regional versions",
        html: `<p>We have written up setups for specific markets: the <a href="/ai-appointment-setter/real-estate">AI appointment setter for real estate</a>, the <a href="/ai-appointment-setter/insurance">AI appointment setter for insurance</a>, <a href="/ai-voice-agents/dental-clinics">AI voice agents for dental clinics</a> and the <a href="/ai-voice-agent-dubai">AI voice agent for Dubai businesses</a>. Our scripts start from the <a href="/templates/ai-voice-agent-script">AI voice agent script</a> template, and the background is in <a href="/glossary/ai-voice-agent">what is an AI voice agent</a>.</p>`,
      },
      {
        h2: "AI sales tools you subscribe to vs a done-for-you setup",
        html: `<div class="table-wrap"><table>
<thead><tr><th></th><th>AI sales software you subscribe to</th><th>Done-for-you AI sales tools</th></tr></thead>
<tbody>
<tr><td>What you get</td><td>A software licence and settings to configure</td><td>Working agents inside your CRM, scripted and tested</td></tr>
<tr><td>Who sets it up</td><td>Your team</td><td>Us, with your approval at each step</td></tr>
<tr><td>Cost</td><td>Usually a monthly subscription</td><td>A one-time build, $999 to $1,999, plus usage at platform rates</td></tr>
<tr><td>Best for</td><td>Sales teams with time to configure and test</td><td>Owners who want leads called, answered and booked now</td></tr>
</tbody></table></div>
<p>All prices are on the <a href="/pricing">pricing</a> page. The tools run on the <a href="/crm-automation">GoHighLevel CRM</a> in most of our builds.</p>`,
      },
      {
        h2: "What does an AI sales agent do on a call?",
        html: `<p>An <strong>AI sales agent</strong> is the voice tool in this set: it makes and takes <strong>AI sales calls</strong> so a new lead hears from you while they are still interested. People also call it an AI voice sales agent or conversational AI for sales. On a typical call it does four things:</p>
<ol>
<li><strong>Calls fast:</strong> it dials a new form lead within about a minute and says it is an AI assistant in the opening lines.</li>
<li><strong>Qualifies:</strong> it asks your questions one at a time, such as the service needed, the timeline and the location.</li>
<li><strong>Books or transfers:</strong> qualified leads get a time on your live calendar or a warm transfer to your team.</li>
<li><strong>Writes it down:</strong> the answers, a short summary and the outcome are saved to the contact in your CRM.</li>
</ol>
<p>It does not close deals on its own or quote prices you have not approved. Your team still runs the sales conversation, with a prepared lead on the calendar. The full setup is on the <a href="/ai-voice-agents">AI voice agents</a> page, the booking side is the <a href="/ai-appointment-setter">AI appointment setter</a>, and the people who build it are on our <a href="/about">about page</a>.</p>`,
      },
      {
        h2: "AI agents for business: the same tools by another name",
        html: `<p>Many people search for <strong>AI agents for business</strong> when they mean the same thing: software that holds a conversation and then takes an action, such as booking a call or updating a deal. Ours are built for selling, which is why we group them as AI sales tools. Each one is described on its own page: <a href="/ai-voice-agents">AI outbound calling</a>, <a href="/ai-chat-agent">AI customer service</a>, the <a href="/ai-appointment-setter">AI appointment setter</a>, the <a href="/ai-receptionist">AI receptionist</a> and <a href="/lead-reactivation">lead reactivation</a>.</p>`,
      },
    ],
    proof: {
      heading: "Appointment results from our follow-up systems",
      items: [
        { value: "5,628", label: "HVAC appointments booked", href: "/case-studies/hvac-5628-appointments-booked" },
        { value: "387", label: "MVA appointments booked", href: "/case-studies/mva-387-appointments-booked" },
        { value: "337", label: "Home services appointments on $1,621", href: "/case-studies/home-services-337-appointments-booked" },
        { value: "$1.52M", label: "Consulting funnel with AI qualification", href: "/milliondollarcasestudy" },
      ],
      more: { label: "See all case studies", href: "/case-studies" },
    },
    faqs: [
      { q: "What is the difference between an AI agent and a chatbot?", a: "A traditional chatbot follows a fixed decision tree of buttons and scripted replies. An AI agent understands free-form questions, answers from an approved knowledge base and takes actions in your systems, such as booking a calendar slot, tagging a contact or transferring a call. We still give agents firm rules, so they never improvise prices or promises." },
      { q: "Do I need all five agents?", a: "No. Most businesses need one or two. A company buying form leads usually starts with a voice agent or appointment setter; a busy clinic or contractor often starts with a receptionist. We recommend the agent that fixes your biggest leak first, then add others once the first one is stable and reviewed." },
      { q: "Which CRM do the agents work with?", a: "We build most agents in GoHighLevel because voice, SMS, chat channels, calendars and pipelines sit in one account, which keeps the setup simple and the data in one place. Other CRMs can work through integrations, but expect more moving parts and a longer testing period before launch." },
      { q: "How much does it cost to build AI agents?", a: "The builds are included in our $1,999 complete suite, alongside the CRM setup, automation, AI booking agent and tracking. Ongoing usage, such as voice minutes, phone numbers and messages, is paid by you directly to the platforms. Voice typically costs $0.10 to $0.25 per minute of talk time." },
      { q: "Will customers know they are talking to AI?", a: "Yes. Our voice agents disclose that they are an AI assistant at the start of each call, and chat agents never claim to be a named human. Disclosure is the honest approach, it is required in a growing number of places, and a fast, useful conversation matters more to prospects than who answers." },
      { q: "How long does it take to launch an AI agent?", a: "A typical agent goes live in 5 to 10 business days. That covers the script or prompt, knowledge base, calendar and CRM connection, handoff rules and internal testing with at least 50 test conversations. After launch we review transcripts weekly for the first month and tighten anything that stalls or confuses people." },
      { q: "What are the best AI sales tools for a small business?", a: "The best ones fix the step where you lose the most deals. For most small businesses that is speed: an agent that calls new leads within a minute and another that answers messages. Next come booking and reminders. Large prospecting databases and call analytics matter more for bigger sales teams with full-time reps." },
      { q: "Can an AI sales agent make sales calls for my business?", a: "Yes. An AI sales agent calls each new lead within about a minute, says it is an AI assistant, asks your qualifying questions and books the good ones on your calendar or transfers them to your team. It calls only contacts who gave permission, and anyone who asks for a person is routed to one." },
      { q: "Are AI sales tools worth it?", a: "They are worth it when leads wait for a reply or go unanswered. In our deployments the running cost works out to roughly $3 to $9 per booked appointment, against about $40 to $120 for a human setter. If your team already reaches every lead within minutes and books them, the gain is smaller." },
    ],
    related: ["/ai-voice-agents", "/ai-appointment-setter", "/ai-chat-agent", "/ai-receptionist", "/lead-reactivation", "/ai-sales-funnels", "/compare/ai-voice-agent-vs-human-setter", "/answering-service/medical-offices", "/blog/how-to-choose-an-answering-service", "/geo-expert", "/aeo-expert"],
    parent: HUB,
    updated: "2026-12-15",
  },
  {
    path: "/ai-chat-agent",
    kind: "service",
    keyword: "ai customer service",
    serviceType: "AI customer service agent",
    title: "AI Customer Service: Chat, SMS and DM Replies 24/7",
    description: "AI customer service that answers website chat, SMS, Messenger, Instagram and WhatsApp in seconds, from answers you approve, and books calls 24/7.",
    eyebrow: "AI customer service",
    h1: "AI customer service that answers chats, texts and DMs in seconds",
    intro:
      "<strong>AI customer service</strong> answers the messages that usually sit unread: website chat, SMS replies, Facebook Messenger, Instagram DMs and WhatsApp. Our AI chat agent replies within seconds at any hour, answers common questions from a knowledge base you approve, asks your qualifying questions, books calls on your live calendar and hands the conversation to a person whenever it should. It runs inside your CRM, so every message lands on the contact record.",
    quick: {
      q: "What is AI customer service?",
      a: "AI customer service is software that answers customer messages on website chat, SMS and social DMs. Ours replies within seconds at any hour, answers only from a knowledge base you approve, books calls on your calendar and hands anything unusual to a person. It is part of our one-time $1,999 suite and goes live in 5 to 10 days.",
    },
    features: {
      eyebrow: "What you get",
      heading: "Every message answered,",
      accent: "day and night.",
      items: [
        { icon: "chat", title: "Replies in seconds", text: "Website chat, SMS, Messenger, Instagram and WhatsApp answered at any hour." },
        { icon: "shield", title: "Approved answers only", text: "It answers from a knowledge base you review. Anything else goes to a person." },
        { icon: "target", title: "Qualifies new leads", text: "Asks two to four of your questions, one at a time, before offering a call." },
        { icon: "calendar", title: "Books and reschedules", text: "Offers real times from your calendar and confirms the booking by text." },
        { icon: "swap", title: "Hands off to your team", text: "Complaints, refunds and unusual requests go to a person with a summary." },
        { icon: "layers", title: "One record per customer", text: "Every conversation is saved on the contact in your CRM." },
      ],
    },
    planner: { sell: "local" },
    sections: [
      {
        h2: "Why do customer messages need an instant reply?",
        html: `<p>A prospect who sends a DM or texts back is at the same point as someone who just filled in a form: interested now, and probably asking competitors too. Across 60+ of our speed-to-lead deployments, contact rate was 84% when leads were reached in the first minute, the median first contact was 38 seconds and lead-to-booking rates rose 2.4x on the same ads. Those figures come from form and call follow-up, but the principle is the same for chat: the first useful reply usually wins. The background is in <a href="/glossary/speed-to-lead">what is speed to lead</a> and our <a href="/blog/speed-to-lead-statistics">speed to lead statistics</a>.</p>`,
      },
      {
        h2: "Which channels can AI customer service answer?",
        html: `<div class="table-wrap"><table>
<thead><tr><th>Channel</th><th>Typical use</th></tr></thead>
<tbody>
<tr><td>Website chat widget</td><td>Visitors on pricing, service or landing pages with a question</td></tr>
<tr><td>SMS</td><td>Replies to follow-up texts and missed-call text-backs</td></tr>
<tr><td>Facebook Messenger</td><td>Click-to-Messenger ads and page messages</td></tr>
<tr><td>Instagram DMs</td><td>Story replies, comment-to-DM and profile messages</td></tr>
<tr><td>WhatsApp</td><td>Markets and customers who prefer WhatsApp to SMS</td></tr>
</tbody></table></div>
<p>We build on GoHighLevel Conversation AI where it fits, or connect another AI model to the CRM when a client needs more control over prompts and logic. Either way the conversation, tags and booking live in one <a href="/gohighlevel-agency">GoHighLevel</a> account.</p>`,
      },
      {
        h2: "How does an AI customer service conversation work?",
        html: `<ol>
<li><strong>Greet and anchor:</strong> reply to what the person actually asked, not a generic welcome.</li>
<li><strong>Qualify:</strong> ask two to four questions from your <a href="/templates/lead-qualification-questions">lead qualification questions</a>, one at a time.</li>
<li><strong>Answer:</strong> respond only from the approved knowledge base. Unknown answers become a handoff, never a guess.</li>
<li><strong>Book:</strong> offer two specific times from the live calendar, then confirm by SMS and email.</li>
<li><strong>Hand off:</strong> pricing negotiations, complaints, sensitive topics or "can I talk to someone?" go straight to your team with a summary.</li>
</ol>`,
      },
      {
        h2: "Why is the knowledge base the most important part?",
        html: `<p>A chat agent is only as good as what it is allowed to say. We write approved answers covering services, process, service area, typical timelines, price ranges you are comfortable sharing and what happens on the call. You review every answer before launch. Anything not in the knowledge base is out of bounds: the agent says it will check with the team and creates a task. That rule is what stops a chatbot from inventing a discount or a guarantee. When your offer, prices or hours change, the knowledge base is updated once, so every channel gives the same answer. Copy for the follow-up messages comes from our <a href="/templates/sms-follow-up-templates">SMS follow-up templates</a>.</p>`,
      },
      {
        h2: "Who is AI customer service for?",
        html: `<p>Chat matters most where prospects message before they call: <a href="/funnels-for/med-spas">med spas</a> answering treatment questions from Instagram, <a href="/funnels-for/real-estate">real estate</a> teams replying to listing inquiries, <a href="/funnels-for/coaches">coaches</a> running DM campaigns and <a href="/funnels-for/home-services">home services</a> companies that get texts after hours. If most of your leads call instead, the <a href="/ai-receptionist">AI receptionist</a> is a better first step, and if they fill in forms, start with the <a href="/ai-voice-agents">AI voice agent</a>. All options are compared on our <a href="/ai-agents">AI agents</a> page.</p>`,
      },
      {
        h2: "How much does AI customer service cost?",
        html: `<p>The chat agent build is part of our $1,999 complete suite with the CRM, automation, AI booking agent and tracking. Message and AI usage fees are billed by the platforms to you. Launch takes 5 to 10 business days, including channel connections, the knowledge base and test conversations. <a href="/book-a-call">Book a call</a> and we will look at where your messages are going unanswered today.</p>`,
      },
      {
        h2: "AI customer service vs a human support team",
        html: `<div class="table-wrap"><table>
<thead><tr><th></th><th>Human support team</th><th>AI customer service</th></tr></thead>
<tbody>
<tr><td>Hours</td><td>Working hours, unless you staff shifts</td><td>24/7, including weekends</td></tr>
<tr><td>First reply</td><td>Depends on how busy the team is</td><td>Within seconds</td></tr>
<tr><td>Several conversations at once</td><td>One per person</td><td>Many at once</td></tr>
<tr><td>Best for</td><td>Complaints, refunds and anything that needs judgment</td><td>Routine questions, booking, rescheduling and after-hours messages</td></tr>
<tr><td>Cost</td><td>Wages for each person</td><td>A one-time build plus usage billed by the platforms</td></tr>
</tbody></table></div>
<p>Most businesses use both: AI for the routine share and the hours nobody is online, and people for the conversations that need them. For phone calls rather than messages, see the <a href="/ai-receptionist">AI receptionist</a> and the <a href="/ai-answering-service">AI answering service</a>.</p>`,
      },
      {
        h2: "Is this the same as an AI chatbot for lead generation?",
        html: `<p>It is the same agent with a wider job. As an <strong>AI chatbot for lead generation</strong>, it replies to new prospects, asks qualifying questions and books calls. As AI customer service, it also answers existing customers: opening hours, directions, what to bring, how to reschedule, and the questions your team answers every day. Both run from the same knowledge base and the same CRM, so a prospect who becomes a customer keeps one conversation history. The calling side of the same system is <a href="/ai-voice-agents">AI outbound calling</a>, and the full set of tools is on our <a href="/ai-agents">AI sales tools</a> page.</p>`,
      },
    ],
    proof: {
      heading: "Lead and booking results from our funnels",
      items: [
        { value: "1,011", label: "Med spa leads on $4,703", href: "/case-studies/med-spa-1011-leads" },
        { value: "174", label: "Coaching appointments on $2,214", href: "/case-studies/coaching-116k-revenue-on-2214-ad-spend" },
        { value: "247", label: "Real estate leads at $16.48", href: "/case-studies/real-estate-247-leads-at-16-48-cpl" },
        { value: "337", label: "Home services appointments on $1,621", href: "/case-studies/home-services-337-appointments-booked" },
      ],
      more: { label: "See med spa results", href: "/case-studies/med-spa-marketing" },
    },
    faqs: [
      { q: "Is an AI chat agent the same as a website chatbot?", a: "It covers more ground. A website chatbot lives in one widget and often follows buttons. Our chat agent answers free-form questions across website chat, SMS, Messenger, Instagram and WhatsApp, uses one knowledge base for all of them, books calls on your live calendar and writes everything back to the same contact record in your CRM." },
      { q: "Can the chat agent answer pricing questions?", a: "Only the way you approve. Many clients share a starting price or range and explain what changes it, and the agent sticks to that wording. If someone asks for a custom quote, a discount or anything outside the knowledge base, the agent hands the conversation to your team instead of guessing." },
      { q: "What happens when someone wants a human?", a: "The agent stops and routes the thread to the right person, with a short summary of what the prospect asked and answered. During business hours your team gets an instant notification; after hours the agent explains when someone will reply and can book a call slot so the lead is not left waiting." },
      { q: "Does it work with Instagram and WhatsApp?", a: "Yes, through the CRM's connected channels, as long as the accounts are business accounts linked to the CRM and the messaging platforms' policies are followed. WhatsApp has its own rules for templates and for messaging people outside an open conversation window, which we set up during the build." },
      { q: "Which AI powers the chat agent?", a: "We use GoHighLevel Conversation AI when the use case fits its built-in features, because it is simplest to maintain. When a client needs more complex logic or tighter control over prompts, we connect another AI model to the CRM. Either way the knowledge base, booking and handoff rules work the same." },
      { q: "How do you stop the bot from saying something wrong?", a: "Three controls. The agent answers only from an approved knowledge base, it hands off on any topic it is not cleared for, and we review conversation logs every week during the first month. When a question comes up repeatedly, we add an approved answer rather than letting the agent improvise." },
      { q: "Can AI customer service replace my support team?", a: "No, and it should not try. It takes the routine share: hours, prices you approve, booking and rescheduling, and replies outside office hours. Anything emotional, complex or outside the knowledge base goes to a person with a summary of the conversation, so your team spends its time on the messages that need judgment." },
      { q: "How much does AI customer service cost?", a: "The build is part of our $1,999 complete suite, a one-time price that also covers the CRM, automation, AI booking agent and tracking. Message and AI usage fees are billed to you by the platforms at their own rates. We charge no monthly fee, and launch takes 5 to 10 business days." },
    ],
    related: ["/ai-agents", "/ai-receptionist", "/speed-to-lead", "/crm-automation", "/funnels-for/med-spas", "/templates/lead-qualification-questions", "/answering-service/medical-offices", "/blog/business-calls-going-to-voicemail", "/aeo-expert", "/geo-expert"],
    parent: HUB,
    updated: "2026-12-01",
  },
  {
    path: "/ai-receptionist",
    kind: "service",
    keyword: "answering service for small business",
    serviceType: "Answering service for small business",
    title: "Answering Service for Small Business: 24/7 AI Receptionist",
    description: "Answering service for small business that picks up every call 24/7, books jobs into your calendar and logs each call in your CRM. Part of our $1,999 suite.",
    eyebrow: "Answering service for small business",
    h1: "Answering Service for Small Business: an AI Receptionist That Books the Job",
    intro:
      "Our <strong>answering service for small business</strong> is an AI receptionist that picks up your business line when your team cannot: after hours, at lunch, during a busy morning or while the owner is on a job. It greets callers, finds out what they need, books appointments from your live calendar, transfers urgent calls to the right person and saves a summary of every call to your CRM. Unlike our outbound agents, it is built for people calling you, whether they are new prospects, existing customers or someone with an urgent problem.",
    quick: {
      q: "What is an answering service for small business?",
      a: "An answering service for small business picks up your calls when nobody is free. Ours is an AI receptionist: it answers 24/7 in a natural voice, answers common questions, books appointments into your calendar and texts your team a summary. It is part of our one-time $1,999 suite and goes live in 5 to 10 business days.",
    },
    features: {
      eyebrow: "What you get",
      heading: "A receptionist that",
      accent: "never misses a call.",
      items: [
        { icon: "phone", title: "Answers on the first ring", text: "Every call is picked up 24/7 with your business name, even when ten calls arrive together." },
        { icon: "chat", title: "Handles common questions", text: "Hours, service area, prices you publish and what to expect, from a list you approve." },
        { icon: "calendar", title: "Books the job", text: "It checks your live calendar, offers open times and books the appointment during the call." },
        { icon: "swap", title: "Transfers what matters", text: "Emergencies, existing clients and high-value calls go to the person you choose." },
        { icon: "bolt", title: "Texts back missed callers", text: "If a call drops, the caller gets a text within seconds asking how you can help." },
        { icon: "layers", title: "Writes to your CRM", text: "A summary, the reason for the call and the outcome are saved to the contact." },
      ],
    },
    planner: { sell: "local" },
    sections: [
      {
        h2: "What does the answering service handle on a call?",
        html: `<p>An AI receptionist answers your phone 24/7 in a natural voice, answers common questions, takes job details, books appointments and sends a summary to your team. No missed calls after hours or during busy times.</p>
<ul>
<li><strong>Answering:</strong> picks up on the first rings, around the clock, with your business name and an AI disclosure.</li>
<li><strong>Missed-call text-back:</strong> if a call still drops, the caller gets a text within seconds asking how you can help.</li>
<li><strong>After-hours booking:</strong> offers open slots from your calendar so night and weekend callers leave with an appointment.</li>
<li><strong>Routing and transfer:</strong> emergencies, existing clients or hot prospects are transferred to the right staff member by rules you set.</li>
<li><strong>FAQs:</strong> hours, service area, what to bring, how estimates work, all from an approved list.</li>
<li><strong>Call summaries:</strong> reason for the call, details collected and outcome are written to the contact in the CRM.</li>
</ul>`,
      },
      {
        h2: "AI receptionist vs answering service vs voicemail",
        html: `<div class="table-wrap"><table>
<thead><tr><th></th><th>Voicemail</th><th>Answering service</th><th>AI receptionist</th></tr></thead>
<tbody>
<tr><td>Answers 24/7</td><td>No</td><td>Usually</td><td>Yes</td></tr>
<tr><td>Books into your calendar</td><td>No</td><td>Sometimes, by message</td><td>Yes, live slots</td></tr>
<tr><td>Writes to your CRM</td><td>No</td><td>Rarely</td><td>Yes, summary and tags</td></tr>
<tr><td>Texts back missed callers</td><td>No</td><td>No</td><td>Yes</td></tr>
<tr><td>Handles many calls at once</td><td>n/a</td><td>Depends on staffing</td><td>Yes</td></tr>
</tbody></table></div>
<p>Voicemail loses most callers. An answering service takes messages but rarely books. An AI receptionist answers instantly, books directly into your calendar and costs a fraction of a staffed service; the price comparison with a live service is on our <a href="/ai-answering-service">AI answering service</a> page.</p>
<p>The real cost of a missed call is rarely visible. Callers who reach voicemail often hang up and dial the next company on the list, and nobody on your team ever knows they called. The AI receptionist turns those silent losses into logged contacts with a reason, a number and usually a booked time, which also tells you how many calls you were missing before. A human receptionist is still better for complex, emotional or high-trust calls. That is why transfer rules are part of every build, and why many clients use the AI only after hours and as overflow. To compare providers, read <a href="/blog/how-to-choose-an-answering-service">how to choose an answering service</a>.</p>`,
      },
      {
        h2: "Industry setups",
        html: `<ul>
<li><strong><a href="/ai-receptionist/hvac">HVAC</a>:</strong> emergency triage and same-day booking, with true emergencies transferred to the on-call tech.</li>
<li><strong><a href="/ai-receptionist/plumbers">Plumbers</a>:</strong> urgent job capture and dispatch notes, so the address and problem are ready before anyone calls back.</li>
<li><strong><a href="/ai-receptionist/contractors">Contractors</a>:</strong> estimate booking with job details, scope and zip code collected on the call.</li>
<li><strong><a href="/ai-receptionist/real-estate">Real estate</a>:</strong> buyer and seller qualification, with hot callers booked for a showing or valuation call.</li>
</ul>
<p>Clinics and <a href="/funnels-for/med-spas">med spas</a> use the same setup to book consultations and answer prep and policy questions, with anything clinical transferred to staff; the dental version is on our <a href="/ai-voice-agents/dental-clinics">AI voice agents for dental clinics</a> page.</p>`,
      },
      {
        h2: "How the call flows into your CRM",
        html: `<p>Inbound calls ring your existing number first if you want them to. Unanswered or after-hours calls forward to the AI receptionist, which runs the conversation, then writes a summary, tags and the booked slot to the contact in <a href="/gohighlevel-agency">GoHighLevel</a>. A new contact enters your pipeline at the right stage and your <a href="/crm-automation">CRM automation</a> takes over with confirmations and reminders from our <a href="/templates/no-show-reminder-sequence">no-show reminder sequence</a>. Check what missed calls and no-shows cost you with the <a href="/tools/no-show-cost-calculator">no-show cost calculator</a>.</p>`,
      },
      {
        h2: "What do you pay for, and how long does setup take?",
        html: `<p>The build is part of our $1,999 complete suite, which includes the CRM and automations. Call minutes are paid directly to the voice platform at its usage rates, usually $0.10 to $0.25 per minute of talk time. Leads who fill in a form instead of calling are handled by the <a href="/ai-appointment-setter">AI appointment setter</a>. Setup takes 5 to 10 business days: call flow and script, FAQ list, calendar and transfer rules, then at least 50 test calls before your real line is forwarded. Other AI options are on our <a href="/ai-agents">AI agents</a> page, or you can <a href="/book-a-call">book a call</a> to map your call flow.</p>`,
      },
      {
        h2: "How much does an AI receptionist cost?",
        html: `<p>An AI receptionist has two costs: the build and the call minutes.</p>
<div class="table-wrap"><table>
<thead><tr><th>Cost</th><th>Amount</th><th>Paid to</th></tr></thead>
<tbody>
<tr><td>Build</td><td>Included in the $1,999 complete suite, one-time</td><td>Funnels That Print</td></tr>
<tr><td>Call minutes</td><td>Usually $0.10 to $0.25 per minute of talk time</td><td>The voice platform, directly</td></tr>
<tr><td>Monthly fee from us</td><td>None</td><td>Not applicable</td></tr>
</tbody></table></div>
<p>For comparison, a fully human answering service is billed by the minute on a monthly plan; the numbers are on our <a href="/ai-answering-service">AI answering service</a> page. The full breakdown is in <a href="/blog/ai-receptionist-cost">how much an AI receptionist costs</a>.</p>`,
      },
      {
        h2: "Is an AI receptionist worth it?",
        html: `<p>It is worth it when missed calls cost you jobs. Three signs: calls arrive while your team is on a job or with a customer, a share of your leads call after hours, and callers who reach voicemail do not call back. The receptionist plugs into the same booking systems behind our published appointment results, such as <a href="/case-studies/home-services-337-appointments-booked">337 home services appointments on $1,621</a>. It is not worth it if you receive only a few calls a week and already answer all of them.</p>`,
      },
      {
        h2: "Does GoHighLevel have an AI receptionist?",
        html: `<p>Yes. GoHighLevel includes voice AI that can answer inbound calls, and we build most receptionists on it so calls, texts, the calendar and the CRM live in one account. Out of the box it needs a script, a knowledge base, transfer rules and testing before it sounds like your business, which is the work we do. See our <a href="/gohighlevel-agency">GoHighLevel expert</a> page for the wider setup.</p>`,
      },
      {
        h2: "Who is a small business answering service for?",
        html: `<p>It suits any small business where calls are worth money and nobody is free to answer every one: trades on job sites, clinics with a busy front desk, agents out at showings, and offices that close at five. We have published setups for <a href="/ai-receptionist/plumbers">plumbing</a>, <a href="/ai-receptionist/hvac">HVAC</a>, <a href="/ai-receptionist/contractors">contractors</a>, <a href="/ai-receptionist/real-estate">real estate</a>, <a href="/answering-service/law-firms">law firms</a>, <a href="/answering-service/medical-offices">medical offices</a> and <a href="/ai-voice-agents/dental-clinics">dental clinics</a>. It is not worth it if you get a few calls a week and already answer them all.</p>`,
      },
      {
        h2: "AI receptionist or virtual receptionist?",
        html: `<p>A <strong>virtual receptionist</strong> is usually a real person answering your calls remotely. An AI receptionist is software doing the same job. The person is better for sensitive or complex calls; the AI answers every call at once, at any hour, and books into your calendar during the call. On published prices, a human service such as <a href="https://www.patlive.com/pricing/" rel="nofollow noopener" target="_blank">PATLive</a> lists $349 a month for 200 minutes as of November 2026, against roughly $20 to $50 of AI usage for the same minutes. The full comparison is in <a href="/blog/ai-receptionist-vs-virtual-receptionist">AI receptionist vs virtual receptionist</a>, and for nights and weekends see the <a href="/after-hours-answering-service">after hours answering service</a>.</p>`,
      },
    ],
    proof: {
      heading: "Appointment results from our follow-up and booking systems",
      items: [
        { value: "5,628", label: "HVAC appointments booked", href: "/case-studies/hvac-5628-appointments-booked" },
        { value: "337", label: "Home services appointments on $1,621", href: "/case-studies/home-services-337-appointments-booked" },
        { value: "387", label: "MVA appointments booked", href: "/case-studies/mva-387-appointments-booked" },
        { value: "1,956", label: "HVAC appointments, $36,444 revenue", href: "/case-studies/hvac-36k-in-revenue" },
      ],
      more: { label: "See HVAC results", href: "/case-studies/hvac-lead-generation" },
    },
    faqs: [
      { q: "How much does an AI receptionist cost for a small business?", a: "Our build is included in the $1,999 complete suite, a one-time price that also covers the funnel, CRM and follow-up automations. After that you pay only the voice platform for call minutes, usually $0.10 to $0.25 per minute. A small business with 80 calls a month typically pays about $20 to $50 in usage." },
      { q: "Can an AI receptionist book appointments?", a: "Yes. It checks your live calendar, offers open times that fit the job type, books the appointment and sends a text confirmation. Reminders go out before the visit, and the booking, the caller's details and a summary of the call are saved on the contact in your CRM." },
      { q: "Does it work for medical or med spa offices?", a: "Yes, for booking, rescheduling and common questions such as hours and directions. It should not give medical advice, and anything clinical is transferred to your staff. If your office must meet specific privacy rules, we discuss them before building so the call flow and tools can be agreed first." },
      { q: "Can callers reach a real person?", a: "Yes. You choose when calls transfer to your team, for example emergencies, existing clients or anyone who asks for a person. If nobody picks up the transfer, the receptionist takes the details, tells the caller what happens next and alerts your team by text so the call is not lost." },
      { q: "Will it sound like a robot?", a: "Modern voice AI sounds natural, with short pauses and normal phrasing. We write the script around your business so the answers match how your team talks, and the receptionist says it is an AI assistant at the start of the call. Test calls before launch let you hear it and change anything." },
      { q: "What is the best AI receptionist for a small business?", a: "The best one is the one set up around your calls: it answers with your business name, knows your services and prices, books into your real calendar and transfers urgent calls. The platform matters less than the script, the knowledge base and the testing." },
      { q: "How long does it take to set up an AI receptionist?", a: "Setup takes 5 to 10 business days. That covers the call flow and script, the list of approved answers, calendar and transfer rules, and test calls before your real line is forwarded. You keep your existing number and can change forwarding rules by time of day at any point." },
      { q: "Is an AI receptionist better than an answering service?", a: "For volume, after-hours calls and calls that should end in a booking, yes: it answers every call at once and books during the call. A human service is better for sensitive or complex conversations, which is why we set transfer rules." },
    ],
    related: ["/ai-agents", "/ai-chat-agent", "/speed-to-lead", "/ai-voice-agents/dental-clinics", "/funnels-for/hvac", "/funnels-for/home-services", "/tools/no-show-cost-calculator", "/ai-answering-service/texas", "/ai-answering-service/california", "/ai-answering-service/florida", "/ai-answering-service/los-angeles-ca", "/ai-answering-service/atlanta-ga"],
    parent: HUB,
    updated: "2026-12-01",
  },
  {
    path: "/lead-reactivation",
    kind: "service",
    keyword: "database reactivation campaign",
    serviceType: "Database reactivation campaign",
    title: "Database Reactivation Campaign with AI SMS and Voice",
    description: "A database reactivation campaign that uses AI SMS and voice to re-engage old leads and past customers in your CRM, with consent and opt-outs built in.",
    eyebrow: "Lead reactivation",
    h1: "A database reactivation campaign for the leads you already paid for",
    intro:
      "A <strong>database reactivation campaign</strong> goes back to the contacts already in your CRM: leads who never booked, quotes that went quiet and past customers who have not bought in a while. We segment the list, write a relevant offer for each group, send AI-assisted SMS, and follow up responders with an AI voice agent or your team. You already paid to acquire these contacts, so the main costs are the build and the messages.",
    quick: {
      q: "What is a database reactivation campaign?",
      a: "It is an outbound campaign to old leads and past customers already in your CRM. Contacts are cleaned and segmented, sent a short, relevant SMS offer, and anyone who replies is handled by an AI agent that answers questions and books a call. Non-responders get a limited follow-up, and opt-outs are honored immediately across every channel.",
    },
    sections: [
      {
        h2: "Who belongs in the campaign",
        html: `<ul>
<li><strong>Unbooked leads:</strong> people who filled in a form months ago and were never reached or never booked.</li>
<li><strong>Stalled quotes:</strong> estimates or proposals with no decision.</li>
<li><strong>No-shows:</strong> booked calls that were missed and never rebooked.</li>
<li><strong>Past customers:</strong> people due for a service, a check-up, a renewal or a next purchase.</li>
</ul>
<p>Each group gets its own message. A past customer due for maintenance and a lead who never spoke to you need different openings, and mixing them is the fastest way to collect opt-outs.</p>`,
      },
      {
        h2: "Consent, opt-outs and SMS registration",
        html: `<p>Reactivation is where compliance matters most, because the contacts are not expecting you. In general terms:</p>
<ul>
<li><strong>Consent:</strong> in the US, the TCPA restricts automated and prerecorded or artificial-voice calls and texts to people who have not given the right kind of consent, and the <a href="https://docs.fcc.gov/public/attachments/DOC-400393A1.pdf" target="_blank" rel="noopener noreferrer">FCC has treated AI-generated voices</a> as artificial voices. We only include contacts with a documented consent source, and we exclude anyone on your internal do-not-contact list.</li>
<li><strong>A2P 10DLC:</strong> US carriers expect business texting from standard local numbers to be registered, with a brand and campaign description. Unregistered traffic is likely to be filtered or blocked, so registration comes before the first send.</li>
<li><strong>Opt-outs:</strong> every first message explains how to stop, and STOP, unsubscribe or do-not-call replies are processed instantly across SMS and voice.</li>
<li><strong>Timing:</strong> messages and calls go out in reasonable local hours.</li>
</ul>
<p>This is a general description, not legal advice. Rules differ by country and state, so your counsel should approve the list and the copy.</p>`,
      },
      {
        h2: "How the campaign runs",
        html: `<ol>
<li><strong>Export and clean:</strong> remove duplicates, invalid numbers, existing customers in active jobs and anyone who opted out.</li>
<li><strong>Segment:</strong> by lead age, source, last stage reached and service interest.</li>
<li><strong>Offer:</strong> one relevant reason to reply now, such as an open slot, a seasonal check or an updated price range.</li>
<li><strong>Send in batches:</strong> in small batches, so your team and calendar can absorb the replies.</li>
<li><strong>AI conversation:</strong> an <a href="/ai-chat-agent">AI chat agent</a> handles SMS replies; warm responders can get a call from an <a href="/ai-voice-agents">AI voice agent</a> or a rep.</li>
<li><strong>Book and remind:</strong> appointments go on the live calendar with reminders from our <a href="/templates/no-show-reminder-sequence">no-show reminder sequence</a>.</li>
<li><strong>Close the loop:</strong> every reply, booking and opt-out is tagged in the <a href="/glossary/crm-pipeline">CRM pipeline</a>.</li>
</ol>`,
      },
      {
        h2: "What we need from you",
        html: `<ul>
<li>CRM access or a contact export with source, date and last status for each contact.</li>
<li>Where and how consent was collected, plus your do-not-contact list.</li>
<li>The offer you are willing to make and any limits on it.</li>
<li>Calendar availability for the booked calls, and who takes handoffs.</li>
<li>Business details for SMS registration if your number is not registered yet.</li>
</ul>
<p>Message copy is based on our <a href="/templates/sms-follow-up-templates">SMS follow-up templates</a> and adapted to each segment.</p>`,
      },
      {
        h2: "What to expect, honestly",
        html: `<p>We do not publish reactivation benchmarks, because results swing with list age, consent quality, offer and industry. Expect most replies in the first day or two after each batch, some opt-outs and wrong numbers, and a booking rate that depends heavily on how recently the contacts spoke to you. Our proof below comes from booking systems we built for new leads, which use the same follow-up and reminder machinery. After the first batch we report replies, bookings and opt-outs per segment, then adjust copy before the next send.</p>`,
      },
      {
        h2: "Pricing",
        html: `<p>The reactivation build is part of our $1,999 complete suite with the CRM, automation, AI booking agent and tracking. SMS, phone numbers and voice minutes are paid by you to the platforms; voice usually runs $0.10 to $0.25 per minute of talk time. To keep new leads from going cold in the first place, pair the campaign with <a href="/speed-to-lead">speed to lead automation</a>. All agent options are on our <a href="/ai-agents">AI agents</a> page, or <a href="/book-a-call">book a call</a> to review your list.</p>`,
      },
    ],
    proof: {
      heading: "Booking results from our follow-up systems",
      items: [
        { value: "5,628", label: "HVAC appointments booked", href: "/case-studies/hvac-5628-appointments-booked" },
        { value: "387", label: "MVA appointments booked", href: "/case-studies/mva-387-appointments-booked" },
        { value: "140", label: "Webinar appointments, 29.7x ROAS", href: "/case-studies/webinar-65k-revenue-on-2184-ad-spend" },
      ],
      more: { label: "See all case studies", href: "/case-studies" },
    },
    faqs: [
      { q: "How old can leads be for a reactivation campaign?", a: "There is no fixed cutoff, but older contacts reply less and are more likely to have changed numbers. We usually split leads into age bands, such as under six months, six to eighteen months and older, so each band gets fitting copy and we can see which groups are worth continuing to contact." },
      { q: "Is it legal to text old leads?", a: "It depends on how consent was collected, where the contacts live and what the messages say. In the US, the TCPA and carrier rules for registered business texting both apply. We only include contacts with a documented consent source and honor opt-outs instantly, but your counsel should confirm the list and copy." },
      { q: "What is A2P 10DLC registration?", a: "It is the US carrier system for registering business text messaging sent from standard ten-digit local numbers. You register your business as a brand and describe your messaging campaign, including sample messages and how people opt in. Unregistered business texts are likely to be filtered or blocked, so we complete it before any send." },
      { q: "Do you use AI voice calls in reactivation?", a: "Usually as a second step. The first touch is a short SMS; contacts who reply with interest can get a call from an AI voice agent or a rep to book the appointment. Cold voice calls to the whole list carry more compliance risk and annoy more people, so we rarely recommend them." },
      { q: "How many results will a reactivation campaign bring?", a: "We do not quote reactivation numbers because results depend on list age, consent quality, offer and industry. After the first batch you get a report of replies, bookings and opt-outs per segment, which tells us quickly whether the list is worth working further and which messages to change." },
    ],
    related: ["/ai-agents", "/ai-chat-agent", "/crm-automation", "/speed-to-lead", "/templates/sms-follow-up-templates", "/ai-voice-agents", "/blog/business-calls-going-to-voicemail"],
    parent: HUB,
    updated: U,
  },
];
