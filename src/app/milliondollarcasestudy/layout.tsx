import type { Metadata } from "next";
import CaseResultsBlock from "@/components/case/CaseResultsBlock";
import { ORG_PUBLISHER, personSchema } from "@/data/schemaOrg";

const BASE_URL = "https://www.funnelsthatprint.com";

export const metadata: Metadata = {
  title: { absolute: "High-Ticket Funnel Case Study: $1.52M in 19 Months" },
  description:
    "High-ticket funnel case study: a consulting offer scaled to $1.52M in 19 months with a VSL funnel, qualification filters and CAPI. See the full build.",
  alternates: {
    canonical: `${BASE_URL}/milliondollarcasestudy`,
  },
  openGraph: {
    title: "$1.52M in 19 Months: High-Ticket Consulting Funnel Case Study",
    description:
      "The full funnel, automation and attribution stack behind $1.52M collected from cold traffic in 19 months.",
    url: `${BASE_URL}/milliondollarcasestudy`,
    type: "article",
    images: [
      {
        url: "/img/og/funnels-that-print-og.jpg",
        width: 1200,
        height: 630,
        alt: "$1.52M Case Study by Funnels That Print",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "$1.52M in 19 Months: High-Ticket Consulting Funnel Case Study",
    description:
      "The full funnel, automation and attribution stack behind $1.52M collected from cold traffic in 19 months.",
    images: ["/img/og/funnels-that-print-og.jpg"],
  },
};

const caseSchemaGraph = {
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
          name: "Case Studies",
          item: `${BASE_URL}/case-studies`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "$1.52M High-Ticket Consulting Case Study",
          item: `${BASE_URL}/milliondollarcasestudy`,
        },
      ],
    },
    {
      "@type": "Article",
      "@id": `${BASE_URL}/milliondollarcasestudy#article`,
      headline:
        "From inconsistent cold traffic to $1.52M in 19 months, on a turnkey Funnels That Print™ acquisition stack",
      alternativeHeadline:
        "High-Ticket Consulting Offer Scaled to $1,520,000",
      description:
        "Comprehensive case study breakdown of scaling a high-ticket consulting firm to $1,520,000 revenue in 19 months using direct-response acquisition funnels.",
      image: `${BASE_URL}/img/og/funnels-that-print-og.jpg`,
      datePublished: "2024-01-15T08:00:00+00:00",
      dateModified: "2026-10-29T12:00:00+00:00",
      author: personSchema("gaurav"),
      publisher: ORG_PUBLISHER,
      about: [
        { "@type": "Thing", name: "High-Ticket Consulting" },
        { "@type": "Thing", name: "Sales Funnel Architecture" },
        { "@type": "Thing", name: "Paid Advertising Acquisition" },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${BASE_URL}/milliondollarcasestudy`,
      },
    },
  ],
};

export default function Case1MLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseSchemaGraph) }}
      />
      {children}
      <div className="box">
        <CaseResultsBlock industries={["coaching-consulting-funnels", "agency-saas-lead-generation"]} perIndustry={3} title="More high-ticket and agency results" className="crb-standalone" />
      </div>
    </>
  );
}
