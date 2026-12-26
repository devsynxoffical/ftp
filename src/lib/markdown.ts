import { SEO_PAGES, getSeoPage } from "@/data/seo";
import { BLOG_POSTS } from "@/data/blogPosts";
import { BRAND_DESCRIPTION } from "@/data/brand";
import { HOME_FAQ_SCHEMA } from "@/data/homeFaqSchema";
import { SERVICE_COLUMNS, RESOURCE_COLUMNS } from "@/data/navMenu";

/**
 * Markdown copies of the site's pages for AI agents (agent-readiness, 4 Dec
 * 2026). Served at /md/<path>.md, returned for "Accept: text/markdown" on
 * Hostinger (.htaccess), advertised with a Link header and <link rel=alternate>,
 * and read by the /mcp endpoint and the in-browser WebMCP tools.
 * Built only from the same data as the HTML pages, so the facts match.
 */
export const SITE = "https://www.funnelsthatprint.com";

const ENTITIES: Record<string, string> = {
  "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&apos;": "'", "&nbsp;": " ",
  "&rarr;": "→", "&larr;": "←", "&middot;": "·", "&times;": "×", "&#8599;": "↗", "&hellip;": "…",
};
const decode = (s: string) => s.replace(/&[a-z#0-9]+;/gi, (e) => ENTITIES[e] ?? e);
const abs = (href: string) => (href.startsWith("/") ? `${SITE}${href}` : href);
const inline = (s: string): string =>
  decode(
    s
      .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_: string, h: string, t: string): string => `[${inline(t)}](${abs(h)})`)
      .replace(/<(strong|b)>([\s\S]*?)<\/\1>/gi, "**$2**")
      .replace(/<(em|i)>([\s\S]*?)<\/\1>/gi, "*$2*")
      .replace(/<code>([\s\S]*?)<\/code>/gi, "`$1`")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]+>/g, "")
  )
    .replace(/\s+/g, " ")
    .trim();

/** Converts the site's own, simple content HTML (headings, paragraphs, lists, tables, links) to Markdown. */
export function htmlToMarkdown(html: string): string {
  let s = html;
  s = s.replace(/<table[^>]*>([\s\S]*?)<\/table>/gi, (_, t: string) => {
    const rows = [...t.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((r) =>
      [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((c) => inline(c[1]).replace(/\|/g, "\\|"))
    );
    if (!rows.length) return "";
    const head = rows[0];
    const out = [`| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`, ...rows.slice(1).map((r) => `| ${r.join(" | ")} |`)];
    return `\n\n${out.join("\n")}\n\n`;
  });
  s = s.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_, l: string) => {
    let n = 0;
    return "\n\n" + [...l.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => `${++n}. ${inline(m[1])}`).join("\n") + "\n\n";
  });
  s = s.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (_, l: string) => "\n\n" + [...l.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => `- ${inline(m[1])}`).join("\n") + "\n\n");
  s = s.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, h) => `\n\n## ${inline(h)}\n\n`);
  s = s.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, h) => `\n\n### ${inline(h)}\n\n`);
  s = s.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, p) => `\n\n${inline(p)}\n\n`);
  // Anything left (callout boxes, step cards, wrappers): keep the text.
  s = s.replace(/<\/?(section|div|span|aside|header|footer)[^>]*>/gi, "\n");
  s = s
    .split("\n")
    .map((line) => (/^(\||- |\d+\. |#)/.test(line.trim()) ? line.trim() : inline(line)))
    .join("\n");
  return s.replace(/\n{3,}/g, "\n\n").trim();
}

const faqMd = (faqs: { q: string; a: string }[]) =>
  faqs.length ? `\n\n## Frequently asked questions\n\n${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}` : "";

function homeMarkdown(): string {
  const faqs = (HOME_FAQ_SCHEMA.mainEntity as { name: string; acceptedAnswer: { text: string } }[]).map((q) => ({ q: q.name, a: q.acceptedAnswer.text }));
  const cols = (c: typeof SERVICE_COLUMNS) =>
    c.map((col) => `### ${col.title}\n\n${col.links.map((l) => `- [${l.label}](${abs(l.href)})`).join("\n")}`).join("\n\n");
  return [
    "# Funnels That Print: sales funnel builder and AI automation agency",
    `URL: ${SITE}/`,
    `> ${BRAND_DESCRIPTION}`,
    "Funnels That Print is a sales funnel builder and sales funnel agency for service businesses. We build done-for-you funnels, AI receptionists, AI appointment setters and GoHighLevel automation, so every lead is followed up in 60 seconds and booked into your calendar.",
    "## Key facts",
    [
      "- Founded in 2019 by Gaurav Kapoor and Rahul Kapoor. Based in Dubai, United Arab Emirates; clients in the US, Canada, the UK, Australia and the UAE.",
      "- 275+ published client results, each with the original ad account, CRM or dashboard proof.",
      "- One-time builds: $999 (design only), $1,499 (design, copy and full build), $1,999 (complete suite with CRM, automation, AI receptionist and tracking). No monthly fee from us.",
      "- AI call minutes usually cost $0.10 to $0.25 each, paid to the voice platform. Ad spend and software are paid by the client.",
      "- Most builds launch in 5 to 10 business days.",
    ].join("\n"),
    "## Services",
    cols(SERVICE_COLUMNS),
    "## Resources",
    cols(RESOURCE_COLUMNS),
    faqMd(faqs).trim(),
    "## Contact",
    `- Book a call: ${SITE}/book-a-call\n- Pricing: ${SITE}/pricing\n- Email: info@funnelsthatprint.com\n- Phone: +91 96256 95456\n- WhatsApp: +1 929 706 3144\n- About: ${SITE}/about\n- Full page list for AI tools: ${SITE}/llms.txt`,
  ].join("\n\n");
}

/** Every path that has a Markdown copy: the home page, every service, industry, tool and guide page, and every blog post. */
export function markdownPaths(): string[] {
  return ["/", ...SEO_PAGES.map((p) => p.path), ...BLOG_POSTS.map((b) => `/blog/${b.slug}`)];
}

/** The Markdown URL for a page path. */
export const markdownUrl = (path: string) => `${SITE}/md${path === "/" ? "/index" : path}.md`;

/** Markdown for one page, or null when the path has no Markdown copy. */
export function pageMarkdown(path: string): string | null {
  if (path === "/") return homeMarkdown();
  const p = getSeoPage(path);
  if (p) {
    const proof = p.proof?.items.length ? `\n\n## Published results\n\n${p.proof.items.map((i) => `- ${i.value}: ${i.label} (${abs(i.href)})`).join("\n")}` : "";
    const feats = p.features ? `\n\n## ${p.features.heading} ${p.features.accent}\n\n${p.features.items.map((i) => `- **${i.title}**: ${i.text}`).join("\n")}` : "";
    return [
      `# ${p.h1}`,
      `URL: ${SITE}${p.path}\nLast updated: ${p.updated}`,
      htmlToMarkdown(`<p>${p.intro}</p>`),
      `## ${p.quick.q}\n\n${p.quick.a}`,
    ].join("\n\n") +
      feats +
      p.sections.map((s) => `\n\n## ${s.h2}\n\n${htmlToMarkdown(s.html)}`).join("") +
      proof +
      faqMd(p.faqs) +
      `\n\n## Next step\n\nBook a call: ${SITE}/book-a-call · Pricing: ${SITE}/pricing\n`;
  }
  if (path.startsWith("/blog/")) {
    const b = BLOG_POSTS.find((x) => `/blog/${x.slug}` === path);
    if (!b) return null;
    return [
      `# ${b.title}`,
      `URL: ${SITE}${path}\nAuthor: ${b.author.name}\nPublished: ${b.publishedAt} · Updated: ${b.updatedAt}`,
      b.keyTakeaways.length ? `## Key takeaways\n\n${b.keyTakeaways.map((t) => `- ${t}`).join("\n")}` : "",
      htmlToMarkdown(b.contentHtml),
    ]
      .filter(Boolean)
      .join("\n\n") + faqMd(b.faqs.map((f) => ({ q: f.question, a: f.answer }))) + "\n";
  }
  return null;
}

/** Compact index of every page for search tools: path, title and one-line summary. */
export function pageIndex(): { path: string; title: string; summary: string; markdown: string }[] {
  return [
    { path: "/", title: "Funnels That Print: sales funnel builder and AI automation agency", summary: BRAND_DESCRIPTION, markdown: markdownUrl("/") },
    ...SEO_PAGES.map((p) => ({ path: p.path, title: p.title, summary: p.description, markdown: markdownUrl(p.path) })),
    ...BLOG_POSTS.map((b) => ({ path: `/blog/${b.slug}`, title: b.metaTitle, summary: b.metaDescription, markdown: markdownUrl(`/blog/${b.slug}`) })),
  ];
}
