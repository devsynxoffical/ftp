import { BLOG_POSTS } from "@/data/blogPosts";
import FooterClient, { type FooterLink } from "./FooterClient";

// Server component: works out the latest guides from the data files and hands
// only those links to the client footer. The service, resource and case study
// link lists moved to the header menus on 3 Dec 2026 (src/data/navMenu.ts).
export default function Footer() {
  const latestGuides: FooterLink[] = [...BLOG_POSTS]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 4)
    .map((post) => ({ href: `/blog/${post.slug}`, label: post.metaTitle }));
  return <FooterClient latestGuides={latestGuides} />;
}
