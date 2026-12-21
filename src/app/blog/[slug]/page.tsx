import { notFound } from "next/navigation";
import WhatsAppCta from "@/components/WhatsAppCta";
import { ORG_PUBLISHER } from "@/data/schemaOrg";
import Link from "next/link";
import Image from "next/image";
import PreferredSourceButton from "@/components/PreferredSourceButton";
import type { Metadata } from "next";
import {
  getBlogPostBySlug,
  getAllBlogSlugs,
  getRelatedPosts,
} from "@/data/blogPosts";
import RoboSection from "@/components/RoboSection";
import { TargetLink } from "@/components/seo/SeoPageView";
import RealClientResults from "@/components/RealClientResults";
import CaseResultsBlock from "@/components/case/CaseResultsBlock";
import { BLOG_CASE_INDUSTRIES } from "@/data/blogCaseLinks";

const BASE_URL = "https://www.funnelsthatprint.com";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | Funnels That Print",
      description: "The requested performance marketing article could not be found.",
    };
  }

  const url = `${BASE_URL}/blog/${post.slug}`;

  return {
    // Absolute: the root template would append " | Funnels That Print" and push
    // these past the ~60 characters Google displays.
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: {
      canonical: url,
      types: { "text/markdown": `https://www.funnelsthatprint.com/md/blog/${post.slug}.md` },
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const postUrl = `${BASE_URL}/blog/${post.slug}`;

  // Structured Data Schema Graph (BlogPosting + BreadcrumbList + FAQPage)
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: BASE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Journal",
            item: `${BASE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        // Google truncates Article headlines over 110 characters; the meta title is 60.
        headline: post.metaTitle,
        alternativeHeadline: post.title,
        description: post.metaDescription,
        // 16:9, 4:3 and 1:1 versions, as Google recommends for Article results and Discover.
        image: [
          `${BASE_URL}${post.image}`,
          `${BASE_URL}${post.image.replace("/img/blog/", "/img/blog/4x3/")}`,
          `${BASE_URL}${post.image.replace("/img/blog/", "/img/blog/1x1/")}`,
        ],
        datePublished: `${post.publishedAt}T08:00:00+00:00`,
        dateModified: `${post.updatedAt}T12:00:00+00:00`,
        abstract: post.keyTakeaways.join(" "),
        author: {
          "@type": "Person",
          "@id": `${BASE_URL}/#person-${post.author.id}`,
          name: post.author.name,
          jobTitle: post.author.role,
          description: post.author.bio,
          image: `${BASE_URL}${post.author.avatar}`,
          url: `${BASE_URL}/team/${post.author.slug}`,
          knowsAbout: post.author.expertise,
          worksFor: { "@id": `${BASE_URL}/#organization` },
          ...(post.author.sameAs.length ? { sameAs: post.author.sameAs } : {}),
        },
        publisher: ORG_PUBLISHER,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".post-h1", ".post-takeaways"],
        },
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        wordCount: post.contentHtml.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": postUrl,
        },
      },
      ...(post.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: post.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  const otherPosts = getRelatedPosts(post, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      <div className="box">
        <article className="post-wrap">
          {/* Back Navigation */}
          <div className="post-nav-back in">
            <Link className="kback" href="/blog">
              &larr; Back to Journal
            </Link>
          </div>

          {/* Header Section */}
          <header className="post-header in">
            <div className="post-meta-top">
              <span className="tag">{post.category}</span>
              <span className="mono">{post.readTime}</span>
              <span className="mono">&middot;</span>
              <span className="mono">Updated {post.updatedAt}</span>
            </div>

            <h1 className="post-h1 d">{post.title}</h1>
            <p className="post-subdeck lead">{post.headline}</p>

            {/* Author Byline */}
            <div className="post-author-byline">
              <div className="post-author-pic">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  width={44}
                  height={44}
                  style={{ objectFit: "cover", borderRadius: "50%" }}
                />
              </div>
              <div>
                <b>
                  <Link href={`/team/${post.author.slug}`} rel="author">
                    {post.author.name}
                  </Link>
                </b>
                <span className="mono">{post.author.role}</span>
              </div>
            </div>
          </header>

          {/* Answer-first summary (AEO): quotable without the rest of the page */}
          {post.keyTakeaways.length > 0 && (
            <aside className="post-takeaways in" aria-label="Key takeaways">
              <span className="tag">Key takeaways</span>
              <ul>
                {post.keyTakeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </aside>
          )}

          <TargetLink path={`/blog/${post.slug}`} />

          {/* Metrics Highlight Banner */}
          {post.metrics && post.metrics.length > 0 && (
            <div className="post-metrics-banner in">
              {post.metrics.map((m, idx) => (
                <div key={idx} className="post-metric-col">
                  <span className="post-metric-val">{m.value}</span>
                  <span className="post-metric-lbl">{m.label}</span>
                  {m.sub && <span className="mono">{m.sub}</span>}
                </div>
              ))}
            </div>
          )}

          {/* Hero Featured Visual */}
          <div className="post-hero-image-wrap in">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Two-Column Reader Layout */}
          <div className="post-layout-grid in">
            {/* Main Content Body */}
            <div className="post-content-col">
              <div
                className="post-prose"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />

              {/* Real case studies from the industries this article covers */}
              {BLOG_CASE_INDUSTRIES[post.slug] && (
                <CaseResultsBlock
                  industries={BLOG_CASE_INDUSTRIES[post.slug]}
                  intro="Verified client results built on the system in this article, with the numbers from the ad account and CRM."
                />
              )}

              {/* Related Reading (internal linking) */}
              {otherPosts.length > 0 && (
                <nav className="post-related-links" aria-label="Related articles">
                  <span className="tag">Related reading</span>
                  <ul>
                    {otherPosts.map((r) => (
                      <li key={r.slug}>
                        <Link href={`/blog/${r.slug}`}>{r.metaTitle}</Link>
                        <span className="mono">{r.category} &middot; {r.readTime}</span>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {/* In-Article Strategy CTA Card */}
              <div className="post-cta-banner">
                <span className="tag">Turnkey Execution</span>
                <h3>Want this autonomous AI funnel built for your business?</h3>
                <p>
                  We engineer high-converting sales funnels, CRM speed-to-lead
                  automations, and 24/7 AI calling agents in 5 to 10 business
                  days. 275+ verified client proofs.
                </p>
                <div className="post-cta-actions">
                  <Link className="btn o" href="/book-a-call">
                    Book a Funnel Strategy Call <i>&#8599;</i>
                  </Link>
                  <WhatsAppCta path={`/blog/${post.slug}`} topic={post.title} />
                  <Link className="btn g" href="/case-studies">
                    View Verified Case Studies <i>&#8599;</i>
                  </Link>
                </div>
              </div>

              {/* FAQ Section */}
              {post.faqs && post.faqs.length > 0 && (
                <section id="faq" className="post-faq-section">
                  <h2>Frequently Asked Questions</h2>
                  <div className="post-faq-list">
                    {post.faqs.map((faq, idx) => (
                      <details key={idx} className="post-faq-item">
                        <summary>
                          <h3>{faq.question}</h3>
                        </summary>
                        <p>{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              )}

              {/* Google preferred source */}
              <aside className="gps-card" aria-label="Follow us on Google">
                <p>
                  <b>Found this useful?</b> Add Funnels That Print as a preferred source on Google to see more of our
                  guides in your search results.
                </p>
                <PreferredSourceButton />
              </aside>

              {/* Author Bio Box */}
              <div className="post-author-box">
                <div className="post-author-box-pic">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    width={72}
                    height={72}
                    style={{ objectFit: "cover", borderRadius: "18px" }}
                  />
                </div>
                <div>
                  <span className="tag">Written By</span>
                  <h3>{post.author.name}</h3>
                  <p>{post.author.bio}</p>
                  <Link className="post-author-link" href={`/team/${post.author.slug}`} rel="author">
                    More from {post.author.name.split(" ")[0]} <i>&#8599;</i>
                  </Link>
                </div>
              </div>
            </div>

            {/* Sticky Sidebar */}
            <aside className="post-sidebar-col">
              <div className="post-sidebar-sticky">
                {post.toc && post.toc.length > 0 && (
                  <div className="post-toc-card">
                    <h3>Table of Contents</h3>
                    <nav className="post-toc-list">
                      {post.toc.map((item) => (
                        <a key={item.id} href={`#${item.id}`} className="post-toc-link">
                          {item.title}
                        </a>
                      ))}
                    </nav>
                  </div>
                )}

                <div className="post-sidebar-cta">
                  <span className="mono">Ready to scale?</span>
                  <b>Build Your Custom Funnel</b>
                  <p>
                    Turn cold traffic into qualified calls with our turnkey
                    acquisition architecture.
                  </p>
                  <Link className="btn o" href="/book-a-call" style={{ width: "100%", justifyContent: "center" }}>
                    Get Strategy Call <i>&#8599;</i>
                  </Link>
                  <WhatsAppCta path={`/blog/${post.slug}`} topic={post.title} style={{ width: "100%", justifyContent: "center", marginTop: 10 }} />
                </div>
              </div>
            </aside>
          </div>

          {/* Related Articles Carousel / Grid */}
          {otherPosts.length > 0 && (
            <section className="post-related-section in">
              <div className="head" style={{ marginBottom: "28px" }}>
                <div>
                  <span className="tag">Continue Reading</span>
                  <h3 className="h3 d" style={{ marginTop: "12px" }}>
                    More Architectural <span className="it">Dispatches</span>
                  </h3>
                </div>
                <Link className="btn g lead" href="/blog">
                  View all articles <i>&#8599;</i>
                </Link>
              </div>

              <div className="blog-grid" style={{ marginTop: 0 }}>
                {otherPosts.map((related) => (
                  <article key={related.slug} className="blog-card">
                    <Link href={`/blog/${related.slug}`} className="blog-card-link">
                      <div className="blog-card-media">
                        <Image
                          src={related.image}
                          alt={related.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          style={{ objectFit: "cover" }}
                        />
                        <span className="blog-card-cat">{related.category}</span>
                      </div>
                      <div className="blog-card-body">
                        <div className="blog-card-meta">
                          <span className="mono">{related.readTime}</span>
                          <span className="mono">&middot;</span>
                          <span className="mono">{related.publishedAt}</span>
                        </div>
                        <h3>{related.title}</h3>
                        <p>{related.excerpt}</p>
                        <div className="blog-card-foot">
                          <span className="blog-card-cta">
                            Read breakdown <i>&#8599;</i>
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>

      <RealClientResults />
      <RoboSection />
    </>
  );
}
