import { markdownPaths, pageMarkdown } from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

/** /md/index.md for the home page, /md/<path>.md for every other page. */
const toSlug = (path: string) => (path === "/" ? ["index.md"] : `${path.slice(1)}.md`.split("/"));
const toPath = (slug: string[]) => {
  const joined = slug.join("/").replace(/\.md$/, "");
  return joined === "index" ? "/" : `/${joined}`;
};

export function generateStaticParams() {
  return markdownPaths().map((p) => ({ slug: toSlug(p) }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const md = pageMarkdown(toPath(slug));
  if (md === null) return new Response("Not found", { status: 404 });
  return new Response(md, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600", Vary: "Accept" },
  });
}
