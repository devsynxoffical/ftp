import type { SeoPage } from "./types";

/**
 * SEO, AEO and GEO expert service pages (owner request, 7 Dec 2026).
 * Rules: no invented prices or client results. Search work is quoted per
 * project, so these pages state no price. The only proof shown is work that
 * anyone can check on this site (llms.txt, Markdown copies, schema, /mcp).
 * No ranking or citation guarantees. One keyword per page:
 * "seo expert", "aeo expert", "geo expert".
 */
const HUB = { name: "Services", path: "/services" };
const U = "2026-12-07";

const QUOTE =
  "Search work is not part of our fixed $999 to $1,999 build packages. We scope it on a call, then agree the scope and price in writing before any work starts.";

const OWN_LIST = `<ul>
<li><a href="/llms.txt">/llms.txt</a>: a plain-text map of the site for AI tools.</li>
<li>A Markdown copy of every service page, guide and blog post, for example <a href="/md/pricing.md">/md/pricing.md</a>.</li>
<li><a href="/robots.txt">/robots.txt</a> with named rules for search and AI crawlers and a Content-Signal line.</li>
<li>FAQ, Service, Breadcrumb and Organization schema that matches the visible text on each page.</li>
<li>A sitemap index split into five sitemaps, so new pages are found quickly.</li>
</ul>`;
const OWN_SITE = `<p>Our published <a href="/case-studies">case studies</a> are funnel and paid ads campaigns, so we do not present them as search results. What we can show is the work itself, live on this site, where anyone can check it:</p>${OWN_LIST}`;

export const SEARCH_EXPERT_PAGES: SeoPage[] = [
  {
    path: "/seo-expert",
    kind: "service",
    keyword: "seo expert",
    serviceType: "Search engine optimization",
    title: "SEO Expert for Service Businesses | Funnels That Print",
    description: "Hire an SEO expert who fixes what blocks rankings: technical audit, page targeting, content and links, tied to booked calls. Scoped and quoted in writing.",
    eyebrow: "SEO expert",
    h1: "An SEO expert who ties rankings to booked calls",
    intro:
      "A good <strong>SEO expert</strong> does three jobs: makes sure search engines can read and index your site, matches each page to one search your buyers actually make, and earns the trust signals that move those pages up. Funnels That Print does this for service businesses that sell through booked calls, and we connect the search work to the funnel and follow-up behind it, so a higher ranking turns into appointments and not just visits.",
    quick: {
      q: "What does an SEO expert do?",
      a: "An SEO expert finds why a site is not ranking and fixes it. That means a technical audit of crawling and indexing, one clear target search per page, content that answers the search better than competing pages, and links from relevant sites. Progress is measured in Google Search Console: impressions, positions and clicks.",
    },
    features: {
      eyebrow: "What is included",
      heading: "Four parts of the",
      accent: "search work.",
      items: [
        { icon: "shield", title: "Technical audit", text: "Crawling, indexing, canonicals, sitemaps, page speed and structured data, checked on every page of the site." },
        { icon: "target", title: "Page targeting", text: "One main search per page, so pages stop competing with each other and each one has a clear job." },
        { icon: "layers", title: "Content", text: "Service, industry and guide pages written to answer the search fully, with real prices and FAQs." },
        { icon: "chart", title: "Authority and reporting", text: "A link plan built on real profiles, partners and press, plus a plain weekly report from Search Console." },
      ],
    },
    sections: [
      {
        h2: "What an SEO expert checks first",
        html: `<p>Most sites that do not rank have one of four problems. We check them in this order, because each one blocks the next:</p>
<ol>
<li><strong>Can Google reach and index the pages?</strong> Blocked crawlers, wrong canonicals, missing sitemaps and pages that Google has discovered but not indexed.</li>
<li><strong>Does each page target one search?</strong> Several pages aiming at the same phrase split the signals, and none of them ranks.</li>
<li><strong>Is the content better than what ranks now?</strong> Thin or near-duplicate pages drag down the whole site.</li>
<li><strong>Does anyone trusted link to the site?</strong> On a new domain, good pages often sit on pages 5 to 9 until relevant sites link in.</li>
</ol>
<p>You get the findings as a short written list, ordered by impact, with what to fix in the site code and what has to happen outside it.</p>`,
      },
      {
        h2: "SEO, AEO and GEO: which one do you need?",
        html: `<p>The three overlap, and most businesses need some of each:</p>
<table>
<tr><th>Work</th><th>Goal</th><th>Where you see it</th></tr>
<tr><td>SEO</td><td>Your pages rank in search results</td><td>Google and Bing listings</td></tr>
<tr><td><a href="/aeo-expert">AEO</a></td><td>Your content is used as the direct answer</td><td>Featured snippets, People Also Ask, voice assistants</td></tr>
<tr><td><a href="/geo-expert">GEO</a></td><td>AI tools cite and recommend your brand</td><td>ChatGPT, Perplexity, Gemini, Google AI Overviews</td></tr>
</table>
<p>SEO is the base. Answer engines and AI tools mostly draw on pages that search engines can already crawl and trust, so we fix that layer first.</p>`,
      },
      {
        h2: "How SEO connects to your funnel",
        html: `<p>Traffic that lands on a page with no next step is wasted. Because we also build the funnel, each page we optimize has a booking path behind it: a <a href="/funnel-builder">funnel</a> that qualifies the visitor, <a href="/speed-to-lead">follow-up in 60 seconds</a>, and an <a href="/ai-receptionist">AI receptionist</a> for the people who call instead of filling in a form. If you already have traffic and few bookings, start with a <a href="/sales-funnel-audit">sales funnel audit</a> before paying for more visitors.</p>`,
      },
      {
        h2: "What we can show today",
        html: OWN_SITE,
      },
      {
        h2: "Timeline and pricing",
        html: `<p>${QUOTE} Technical fixes usually show up in Search Console within a few weeks. Rankings for competitive searches take longer, often several months on a new domain, and depend on links and competition. We do not guarantee positions, and you should be careful with anyone who does.</p>`,
      },
    ],
    faqs: [
      { q: "How long does SEO take to work?", a: "Technical fixes such as indexing and page targeting usually show in Google Search Console within a few weeks. Rankings for competitive searches take longer, often several months on a newer domain, because they depend on how many trusted sites link to you and how strong the competing pages are." },
      { q: "How much does an SEO expert cost?", a: "It depends on the size of the site and how much content and link work is needed, so we do not publish a fixed price for search work. We scope it on a call and agree the scope and price in writing before anything starts. Our fixed $999 to $1,999 packages cover funnel builds, not SEO." },
      { q: "Do you guarantee first page rankings?", a: "No. Nobody controls Google's results, so a guarantee is either a promise about easy searches nobody makes or a promise that cannot be kept. What we commit to is the work: the audit, the fixes, the pages and a plain weekly report showing impressions, positions and clicks from Search Console." },
      { q: "What is the difference between SEO, AEO and GEO?", a: "SEO gets your pages ranked in search results. AEO, answer engine optimization, shapes content so it is used as the direct answer in featured snippets and voice assistants. GEO, generative engine optimization, helps AI tools such as ChatGPT and Perplexity cite and recommend your brand. They share the same technical base." },
      { q: "Do you build backlinks?", a: "We plan and prepare them: brand profiles, agency and partner directories, expert quotes, guest articles and client credits. We do not buy links or use link networks, because those put a site at risk. Creating accounts and posting on other sites is done with your approval, in your business's name." },
      { q: "Can you work on a site you did not build?", a: "Yes. The audit works on any platform, including WordPress, Webflow, Shopify, GoHighLevel and custom builds. Some fixes depend on what the platform allows, so the written findings separate what can be changed in your current setup from what would need a rebuild." },
    ],
    related: ["/aeo-expert", "/geo-expert", "/sales-funnel-audit", "/funnel-builder", "/speed-to-lead", "/ai-receptionist", "/about"],
    parent: HUB,
    updated: U,
  },
  {
    path: "/aeo-expert",
    kind: "service",
    keyword: "aeo expert",
    serviceType: "Answer engine optimization",
    title: "AEO Expert: Answer Engine Optimization Services",
    description: "An AEO expert structures your pages so search and voice assistants use them as the direct answer: quick answers, FAQs, schema and clear facts.",
    eyebrow: "AEO expert",
    h1: "An AEO expert who makes your page the answer",
    intro:
      "More searches now end with an answer on the results page instead of a click. An <strong>AEO expert</strong>, short for answer engine optimization, shapes your content so that the answer shown is yours: in featured snippets, People Also Ask boxes, voice assistants and AI summaries. Funnels That Print builds this into service business sites, with the quick answers, FAQs and structured data that answer engines read first.",
    quick: {
      q: "What is an AEO expert?",
      a: "An AEO expert optimizes content for answer engines: the parts of search that reply directly instead of listing links. The work is finding the questions buyers ask, writing a clear 40 to 60 word answer near the top of the page, adding FAQs and schema that match the visible text, and keeping facts consistent everywhere.",
    },
    features: {
      eyebrow: "What is included",
      heading: "How a page becomes",
      accent: "the answer.",
      items: [
        { icon: "chat", title: "Question research", text: "The real questions buyers ask, taken from Search Console, People Also Ask and your own sales calls." },
        { icon: "bolt", title: "Quick answers", text: "A direct 40 to 60 word answer under the heading, before any long explanation." },
        { icon: "layers", title: "FAQ and schema", text: "FAQ, Service and Breadcrumb markup that matches the words on the page exactly." },
        { icon: "shield", title: "Consistent facts", text: "One version of your prices, hours, services and contact details across every page and profile." },
      ],
    },
    sections: [
      {
        h2: "Where answer engines show up",
        html: `<ul>
<li><strong>Featured snippets:</strong> the boxed answer above the normal results.</li>
<li><strong>People Also Ask:</strong> the expandable questions under a search.</li>
<li><strong>Voice assistants:</strong> a single spoken answer, often read from one page.</li>
<li><strong>AI summaries:</strong> generated answers that quote or link a few sources. Getting cited there is closely related work, covered on our <a href="/geo-expert">GEO expert</a> page.</li>
</ul>
<p>In each case the engine needs a short, clear, self-contained answer it can lift. Pages that bury the answer in the fifth paragraph rarely get picked.</p>`,
      },
      {
        h2: "What an answer engine optimization expert changes on a page",
        html: `<ol>
<li><strong>Put the question in a heading</strong>, worded the way people ask it.</li>
<li><strong>Answer it in the next 40 to 60 words</strong>, in plain language, with the key number or fact included.</li>
<li><strong>Use lists and tables</strong> for steps, comparisons and prices, because those formats are easy to extract.</li>
<li><strong>Add an FAQ block</strong> with five or six real follow-up questions.</li>
<li><strong>Mark it up</strong> with schema that repeats the visible text, never extra claims hidden in code.</li>
<li><strong>Date and attribute it</strong>, so the engine can see who wrote it and when it was updated.</li>
</ol>`,
      },
      {
        h2: "The pattern on this site",
        html: `<p>Every service page here follows that pattern, including the one you are reading: a direct answer in the opening paragraph, sections headed by the questions buyers ask, then FAQs with matching schema. The supporting pieces are live and public:</p>${OWN_LIST}`,
      },
      {
        h2: "AEO for businesses that sell by phone",
        html: `<p>For a local or service business, the questions that matter are practical: what it costs, how fast you can come, whether you cover an area, what happens after hours. We write those answers once and reuse them in three places: on the page, in the script of your <a href="/ai-receptionist">AI receptionist</a>, and in your <a href="/ai-chat-agent">chat agent</a>. A caller, a searcher and an AI tool then all get the same answer.</p>`,
      },
      {
        h2: "Timeline and pricing",
        html: `<p>${QUOTE} Restructuring existing pages is the fastest part and is often done in days. Whether an engine then chooses your answer depends on its own systems and on how trusted your site is, so we do not promise a snippet or a citation. If your site has indexing or authority problems, the <a href="/seo-expert">SEO work</a> comes first.</p>`,
      },
    ],
    faqs: [
      { q: "What does AEO stand for?", a: "AEO stands for answer engine optimization. It is the practice of structuring content so that search engines, voice assistants and AI tools can use it as the direct answer to a question. It grew out of work on featured snippets and voice search and now covers AI-generated answers too." },
      { q: "How is AEO different from SEO?", a: "SEO aims to rank a page in the list of results. AEO aims to have part of that page shown or spoken as the answer itself. AEO depends on SEO, since engines mostly take answers from pages they already crawl and trust, but it adds work on question wording, short answers and schema." },
      { q: "Is AEO the same as GEO?", a: "They overlap. AEO focuses on being the direct answer in search features and voice assistants. GEO, generative engine optimization, focuses on being cited or recommended by AI tools such as ChatGPT, Perplexity and Gemini. The page structure is similar; GEO adds work on AI crawler access and brand mentions across the web." },
      { q: "Can you guarantee a featured snippet?", a: "No. Search engines decide which page to quote, and they change that choice often. We can make your page a strong candidate by answering the question clearly, structuring it well and marking it up correctly. We report honestly on which questions you appear for, using Search Console data." },
      { q: "Does FAQ schema still help?", a: "It helps engines understand the page, as long as it matches the visible text. Google shows FAQ rich results for far fewer sites than it used to, so the markup is not a shortcut to extra space in results. We add it for clarity and never mark up questions that are not on the page." },
      { q: "How much does AEO cost?", a: "It depends on how many pages need restructuring and whether new pages are needed for questions you do not cover yet. We scope it on a call and agree the scope and price in writing before work starts. It is separate from our fixed funnel build packages." },
    ],
    related: ["/seo-expert", "/geo-expert", "/ai-receptionist", "/ai-chat-agent", "/sales-funnel-audit", "/glossary", "/about"],
    parent: HUB,
    updated: "2026-12-20",
  },
  {
    path: "/geo-expert",
    kind: "service",
    keyword: "geo expert",
    serviceType: "Generative engine optimization",
    title: "GEO Expert: Generative Engine Optimization Services",
    description: "A GEO expert helps ChatGPT, Perplexity, Gemini and Google AI Overviews find, understand and cite your business: crawler access, llms.txt and clear facts.",
    eyebrow: "GEO expert",
    h1: "A GEO expert who gets your business into AI answers",
    intro:
      "Buyers now ask ChatGPT, Perplexity, Gemini and Google's AI Overviews who to hire. A <strong>GEO expert</strong>, short for generative engine optimization, makes sure those tools can reach your site, understand what you sell and find enough consistent information to mention you. Funnels That Print does this work for service businesses, and we run all of it on our own site first, where you can inspect it.",
    quick: {
      q: "What is a GEO expert?",
      a: "A GEO expert optimizes a business for generative AI search. The work covers letting AI crawlers reach the site, publishing clean machine-readable versions of key pages, writing self-contained passages that are easy to quote, and keeping the brand's facts consistent across the web so AI tools can cite it with confidence.",
    },
    features: {
      eyebrow: "What is included",
      heading: "Four layers of",
      accent: "AI visibility.",
      items: [
        { icon: "shield", title: "Crawler access", text: "Check that GPTBot, ClaudeBot, PerplexityBot and Google's crawlers are allowed and not blocked by the host." },
        { icon: "layers", title: "Machine-readable content", text: "llms.txt, Markdown copies of pages and schema, so AI tools read facts instead of guessing from layout." },
        { icon: "chat", title: "Quotable passages", text: "Short, self-contained answers with the number or fact inside them, easy for a model to lift and cite." },
        { icon: "users", title: "Brand consistency", text: "The same name, description, prices and founders on your site and every profile that mentions you." },
      ],
    },
    sections: [
      {
        h2: "How AI tools decide who to mention",
        html: `<p>Generative tools answer from two places: what they learned in training, and what they fetch live from the web when you ask. To be mentioned, a business needs to be reachable in both:</p>
<ul>
<li><strong>Reachable:</strong> the AI crawler is allowed in robots.txt and is not rate limited or blocked by the hosting firewall. This is a common hidden problem.</li>
<li><strong>Readable:</strong> the key facts are in plain text and structured data, not only in images, video or scripts.</li>
<li><strong>Quotable:</strong> a passage answers the question on its own, without needing the rest of the page.</li>
<li><strong>Corroborated:</strong> other sites say the same thing about you: directories, profiles, partner pages, articles.</li>
</ul>`,
      },
      {
        h2: "What a GEO expert sets up",
        html: `<ol>
<li><strong>Crawler audit.</strong> We request your pages as each major AI crawler and record what comes back, so blocks at the host level are found.</li>
<li><strong>robots.txt and content signals.</strong> Clear rules for search and AI crawlers, including whether your content may be used for AI answers and training. That choice is yours.</li>
<li><strong>llms.txt and Markdown copies.</strong> A map of the site and clean text versions of the pages that matter.</li>
<li><strong>Passage rewrites.</strong> Quick answers, definitions, prices and steps written so they stand alone.</li>
<li><strong>Entity cleanup.</strong> One consistent description of the business across the site, schema and public profiles.</li>
<li><strong>Agent readiness.</strong> For sites that want it, endpoints AI agents can call directly, such as an MCP server.</li>
</ol>`,
      },
      {
        h2: "What we run on our own site",
        html: `${OWN_SITE}<p>We also publish an <a href="/agent-data.json">agent data file</a> and a read-only MCP endpoint at /mcp with a public <a href="/.well-known/mcp/server-card.json">server card</a>, so AI agents can look up our services, prices and contact details directly.</p>`,
      },
      {
        h2: "How we measure GEO honestly",
        html: `<p>There is no Search Console for AI answers yet, so anyone promising exact AI rankings is guessing. What can be measured:</p>
<ul>
<li>Whether each AI crawler gets a successful response from your site.</li>
<li>Visits from AI tools in your analytics and server logs.</li>
<li>A fixed set of buyer questions, asked in each tool on a schedule, with a record of whether you are mentioned.</li>
<li>Search Console impressions for long, conversational queries, which often come from AI-assisted search.</li>
</ul>
<p>Answers vary between users and days, so we report trends, not single screenshots.</p>`,
      },
      {
        h2: "Timeline and pricing",
        html: `<p>${QUOTE} The technical layer, crawler access, llms.txt, Markdown copies and schema, is usually days of work. Being mentioned by AI tools takes longer and is never guaranteed, because it depends on how each tool refreshes its data and how well known your brand is. GEO sits on top of <a href="/seo-expert">SEO</a> and <a href="/aeo-expert">AEO</a>; we will tell you if those need attention first.</p>`,
      },
    ],
    faqs: [
      { q: "What does GEO stand for?", a: "GEO stands for generative engine optimization. It means preparing a website and brand so that generative AI tools, such as ChatGPT, Perplexity, Gemini, Claude and Google's AI Overviews, can find, understand and cite it when they answer questions. It is sometimes called AI search optimization or LLM optimization." },
      { q: "Can you guarantee that ChatGPT will recommend my business?", a: "No, and nobody can. AI tools choose their sources with systems that are not public and that change often. We can remove the blocks that stop them reaching you, make your facts easy to read and quote, and track whether mentions improve over time for a fixed set of buyer questions." },
      { q: "What is llms.txt and do I need it?", a: "llms.txt is a plain text file at the root of a site that lists its most important pages with short descriptions, written for AI tools. It is a proposed convention, not an official standard, and not every tool reads it. It is cheap to add and does no harm, so we include it." },
      { q: "Should I block AI crawlers or allow them?", a: "It is a business decision. Allowing them gives AI tools a chance to cite you; blocking them protects content you do not want reused. Many businesses that sell services allow AI answers because being mentioned brings leads. We set the rules you choose in robots.txt and check that your host respects them." },
      { q: "Is GEO different from SEO?", a: "Yes, though it builds on it. SEO targets rankings in search results. GEO targets mentions and citations inside AI-generated answers. A site that search engines cannot crawl or do not trust will struggle with both, so technical SEO and clear content come first, then the GEO layer on top." },
      { q: "How much does GEO cost?", a: "It depends on the size of the site and how much content needs rewriting, so we do not publish a fixed price. We scope it on a call and agree the scope and price in writing before work starts. It is separate from our fixed $999 to $1,999 funnel build packages." },
    ],
    related: ["/seo-expert", "/aeo-expert", "/ai-agents", "/ai-chat-agent", "/sales-funnel-audit", "/glossary", "/about"],
    parent: HUB,
    updated: U,
  },
];
