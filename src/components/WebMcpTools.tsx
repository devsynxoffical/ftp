"use client";

import { useEffect } from "react";

/**
 * WebMCP: registers read-only tools for in-browser AI agents on every page
 * (agent-readiness, 4 Dec 2026). The draft spec puts the API on
 * document.modelContext; some agents and checkers look on
 * navigator.modelContext, so both are supported. Browsers without WebMCP
 * skip this entirely. Data comes from /agent-data.json and the Markdown copies
 * under /md/, the same sources as the /mcp server.
 */
type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean };
type Tool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, boolean>;
  execute: (args: Record<string, unknown>) => Promise<ToolResult>;
};
type ModelContext = { registerTool: (tool: Tool, options?: { signal?: AbortSignal }) => unknown };

type AgentData = {
  contact: Record<string, string>;
  pricing: { currency: string; note: string; usage: string; setupTime: string; pricingPage: string; packages: { name: string; price: number; includes: string }[] };
  services: { group: string; items: { name: string; url: string }[] }[];
  pages: { path: string; title: string; summary: string; markdown: string }[];
};

const SITE = "https://www.funnelsthatprint.com";
const text = (t: string, isError = false): ToolResult => ({ content: [{ type: "text", text: t }], ...(isError ? { isError } : {}) });
const READ_ONLY = { readOnlyHint: true };

let dataPromise: Promise<AgentData> | null = null;
const loadData = () => (dataPromise ??= fetch("/agent-data.json").then((r) => r.json() as Promise<AgentData>));

const TOOLS: Tool[] = [
  {
    name: "get_pricing",
    description: "Funnels That Print build packages and prices (USD, one-time), usage costs and setup time.",
    inputSchema: { type: "object", properties: {} },
    annotations: READ_ONLY,
    async execute() {
      const { pricing: p } = await loadData();
      return text(
        [
          `Funnels That Print pricing (${p.currency}, one-time builds):`,
          ...p.packages.map((k) => `- ${k.name}: $${k.price.toLocaleString("en-US")}. ${k.includes}`),
          p.usage,
          p.setupTime,
          p.note,
          `Details: ${p.pricingPage}`,
        ].join("\n")
      );
    },
  },
  {
    name: "list_services",
    description: "All services offered by Funnels That Print (answering services, AI and automation, funnels), grouped, with page URLs.",
    inputSchema: { type: "object", properties: {} },
    annotations: READ_ONLY,
    async execute() {
      const { services } = await loadData();
      return text(services.map((g) => `## ${g.group}\n${g.items.map((i) => `- ${i.name}: ${i.url}`).join("\n")}`).join("\n\n"));
    },
  },
  {
    name: "search_site",
    description: "Find pages on funnelsthatprint.com (services, industries, tools, guides, blog posts) matching a query. Returns titles, summaries and URLs.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: 'Words to look for, for example "after hours answering service".' },
        limit: { type: "integer", minimum: 1, maximum: 20, description: "Maximum results (default 8)." },
      },
      required: ["query"],
    },
    annotations: READ_ONLY,
    async execute(args) {
      const q = String(args.query ?? "").toLowerCase().trim();
      if (!q) return text("Provide a query.", true);
      const limit = Math.min(20, Math.max(1, Number(args.limit) || 8));
      const words = q.split(/\s+/).filter((w) => w.length > 1);
      const { pages } = await loadData();
      const hits = pages
        .map((p) => {
          const title = p.title.toLowerCase();
          const hay = `${title} ${p.summary.toLowerCase()} ${p.path}`;
          let s = (hay.includes(q) ? 10 : 0) + (title.includes(q) ? 10 : 0);
          for (const w of words) s += (hay.includes(w) ? 2 : 0) + (title.includes(w) ? 2 : 0);
          return { s, p };
        })
        .filter((h) => h.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, limit);
      if (!hits.length) return text(`No pages matched "${q}". Full page list: ${SITE}/llms.txt`);
      return text(hits.map(({ p }) => `- ${p.title}\n  ${SITE}${p.path}\n  ${p.summary}`).join("\n"));
    },
  },
  {
    name: "get_page",
    description: 'The full content of one funnelsthatprint.com page as Markdown. Pass a path such as "/pricing", or "/" for the home page.',
    inputSchema: {
      type: "object",
      properties: { path: { type: "string", description: "Page path or full URL on funnelsthatprint.com." } },
      required: ["path"],
    },
    annotations: READ_ONLY,
    async execute(args) {
      const raw = String(args.path ?? "").replace(/^https?:\/\/[^/]+/i, "");
      const path = "/" + raw.replace(/^\/+|\/+$/g, "");
      const { pages } = await loadData();
      const page = pages.find((p) => p.path === path);
      if (!page) return text(`No page with that path. Use search_site to find one, or see ${SITE}/llms.txt`, true);
      const res = await fetch(page.markdown.replace(SITE, ""));
      return res.ok ? text(await res.text()) : text("The page could not be loaded.", true);
    },
  },
  {
    name: "get_contact",
    description: "How to contact Funnels That Print or book a strategy call. Returns links only; it does not send anything.",
    inputSchema: { type: "object", properties: {} },
    annotations: READ_ONLY,
    async execute() {
      const { contact: c } = await loadData();
      return text([`Book a strategy call: ${c.bookCall}`, `Contact form: ${c.contactPage}`, `Email: ${c.email}`, `Phone and WhatsApp: ${c.phone}`].join("\n"));
    },
  },
];

export default function WebMcpTools() {
  useEffect(() => {
    const mc =
      (document as unknown as { modelContext?: ModelContext }).modelContext ??
      (navigator as unknown as { modelContext?: ModelContext }).modelContext;
    if (!mc || typeof mc.registerTool !== "function") return;
    const controller = new AbortController();
    for (const tool of TOOLS) {
      try {
        mc.registerTool(tool, { signal: controller.signal });
      } catch {
        // A tool with this name is already registered (for example after a hot reload).
      }
    }
    return () => controller.abort();
  }, []);
  return null;
}
