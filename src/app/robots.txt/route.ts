export const dynamic = "force-static";

/**
 * robots.txt. Written as a route (not robots.ts) so it can carry the
 * Content-Signal line (contentsignals.org), which Next's robots helper cannot
 * output. Same crawl rules as before: everything allowed except /api/.
 *
 * Content signals: search=yes (search indexing and links), ai-input=yes (AI
 * answers that cite pages), ai-train=yes (model training). ai-train is "yes"
 * to match the existing policy of explicitly allowing GPTBot,
 * Google-Extended and the other AI crawlers. Change it to "no" here if the
 * owner prefers to opt out of training.
 */
const BASE = "https://www.funnelsthatprint.com";
const SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=yes";
const SEARCH_BOTS = ["Googlebot", "Bingbot", "Applebot", "DuckDuckBot", "YandexBot", "Baiduspider", "Slurp"];
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "anthropic-ai", "Google-Extended", "Applebot-Extended", "cohere-ai", "Meta-ExternalAgent", "Bytespider"];

const group = (agents: string[]) => [...agents.map((a) => `User-agent: ${a}`), SIGNAL, "Allow: /", "Disallow: /api/", ""].join("\n");

export function GET() {
  const body = [
    "# Funnels That Print. Content may be used for search, AI answers and AI training, with attribution.",
    "# Content signals: https://contentsignals.org/",
    "",
    group(["*"]),
    "# Search engine indexers",
    group(SEARCH_BOTS),
    "# AI search and answer engines (GEO / AEO)",
    group(AI_BOTS),
    `Sitemap: ${BASE}/sitemap.xml`,
    `Sitemap: ${BASE}/feed.xml`,
    `Host: ${BASE}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
