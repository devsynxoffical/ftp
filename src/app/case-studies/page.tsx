import type { Metadata } from "next";
import WhatsAppCta from "@/components/WhatsAppCta";
import { ORG_PUBLISHER } from "@/data/schemaOrg";
import ServiceSchema from "@/components/ServiceSchema";
import Link from "next/link";
import RoboSection from "@/components/RoboSection";
import JournalPreview from "@/components/JournalPreview";
import IndustryLinks from "@/components/case/IndustryLinks";
import PageFaq from "@/components/PageFaq";
import { PAGE_FAQS, PAGE_QUICK } from "@/data/pageFaqs";
import RealClientResults from "@/components/RealClientResults";
import VideoTestimonials from "@/components/VideoTestimonials";

export const metadata: Metadata = {
  title: "Sales Funnel Case Studies (275+)",
  description:
    "Browse 275+ verified sales funnel case studies: lead generation funnels for roofing, mortgage, medspa, legal and coaching, plus eCommerce and DTC results.",
  alternates: {
    canonical: "https://www.funnelsthatprint.com/case-studies",
  },
  openGraph: {
    title: "Sales Funnel Case Studies: 275+ Verified Client Results",
    description:
      "Real screenshots and numbers from 275+ lead generation and eCommerce funnels built by Funnels That Print.",
    url: "https://www.funnelsthatprint.com/case-studies",
    type: "website",
    images: [
      {
        url: "/img/og/funnels-that-print-og.jpg",
        width: 1200,
        height: 630,
        alt: "Funnels That Print Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sales Funnel Case Studies: 275+ Verified Client Results",
    description:
      "Real screenshots and numbers from 275+ lead generation and eCommerce funnels built by Funnels That Print.",
    images: ["/img/og/funnels-that-print-og.jpg"],
  },
};

const BASE_URL = "https://www.funnelsthatprint.com";

const caseStudiesSchema = {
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
      ],
    },
    {
      "@type": "CollectionPage",
      "@id": `${BASE_URL}/case-studies/#collection`,
      url: `${BASE_URL}/case-studies`,
      name: "Funnels That Print Client Case Studies & Proofs",
      description:
        "275+ verified case studies across high-ticket B2B consulting, service businesses, and high-growth DTC eCommerce funnels.",
      publisher: ORG_PUBLISHER,
      hasPart: [
        {
          "@type": "WebPage",
          name: "High-Ticket Consulting ($1.52M in 19 Months)",
          url: `${BASE_URL}/milliondollarcasestudy`,
        },
        {
          "@type": "WebPage",
          name: "Low-Ticket Scaling System ($847,307 Collected)",
          url: `${BASE_URL}/scalelowticket`,
        },
        {
          "@type": "CollectionPage",
          name: "125+ Lead Generation Case Studies",
          url: `${BASE_URL}/case-leadgen`,
        },
        {
          "@type": "CollectionPage",
          name: "126+ eCommerce & DTC Funnel Case Studies",
          url: `${BASE_URL}/case-ecom`,
        },
      ],
    },
  ],
};

export default function CaseStudiesPage() {
  return (
    <>
      <ServiceSchema path="/case-studies" name="Sales funnel build and optimization" serviceType="Sales funnel design, build and automation" description="Done-for-you lead generation and eCommerce funnels with CRM automation, AI follow-up and tracking, backed by 275+ documented client results." />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudiesSchema) }}
      />

      <div className="box">
        <header className="cshero">
          <h1 className="h1 d">
            Sales funnel <span className="it">case studies</span>
          </h1>
          <p className="lead">
            These sales funnel case studies document 275+ client results since
            2019, with real ad account screenshots: 125+ lead generation funnels
            for roofing, mortgage, medspa, legal and coaching, and 126+ eCommerce
            and DTC campaigns. Pick a library below, or scan the summary table of
            headline results by industry.
          </p>
        </header>

        <div className="hub">
          <Link className="hc lg" href="/case-leadgen">
            <div className="fan">
              <img
                src="/img/lg/Dd9D3rnSCMT.webp"
                alt="Lead generation case study proof"
                loading="lazy"
                style={{ "--r": "-8deg", "--x": "-30%" } as React.CSSProperties}
              />
              <img
                src="/img/lg/DdN7bs-xSg7.webp"
                alt="Lead generation case study proof"
                loading="lazy"
                style={{ "--r": "0deg", "--x": "0%" } as React.CSSProperties}
              />
              <img
                src="/img/lg/DbHD8X3ksnz.webp"
                alt="Lead generation case study proof"
                loading="lazy"
                style={{ "--r": "8deg", "--x": "30%" } as React.CSSProperties}
              />
            </div>
            <div className="hb">
              <span className="ht">QualifiedLeadsX&trade;</span>
              <h2>Lead generation</h2>
              <div className="hn">
                <b>125</b>
                <span>case studies</span>
              </div>
              <p>
                Booked calls, verified leads and lower cost per lead for service
                businesses, agencies, coaches and local trades.
              </p>
              <div className="hch">
                <span>Roofing</span>
                <span>Legal / MVA</span>
                <span>Mortgage</span>
                <span>MedSpa</span>
                <span>Coaching</span>
                <span>Low-ticket</span>
              </div>
              <span className="btn hbtn">
                Explore lead gen cases <i>&#8599;</i>
              </span>
            </div>
          </Link>

          <Link className="hc ec" href="/case-ecom">
            <div className="fan">
              <img
                src="/img/cs2/C-4VFNmBfUA.webp"
                alt="E-commerce case study proof"
                loading="lazy"
                style={{ "--r": "-8deg", "--x": "-30%" } as React.CSSProperties}
              />
              <img
                src="/img/cs2/DMLC9R1Bn-m.webp"
                alt="E-commerce case study proof"
                loading="lazy"
                style={{ "--r": "0deg", "--x": "0%" } as React.CSSProperties}
              />
              <img
                src="/img/cs2/DCpIoi0hNhx.webp"
                alt="E-commerce case study proof"
                loading="lazy"
                style={{ "--r": "8deg", "--x": "30%" } as React.CSSProperties}
              />
            </div>
            <div className="hb">
              <span className="ht">Brand Scaling Hacks</span>
              <h2>Ecom &amp; DTC</h2>
              <div className="hn">
                <b>126</b>
                <span>case studies</span>
              </div>
              <p>
                Revenue and ROAS for direct-response eCommerce and DTC brands scaled
                with Meta ads and creative engines.
              </p>
              <div className="hch">
                <span>eCommerce</span>
                <span>DTC brands</span>
                <span>Beauty &amp; skincare</span>
                <span>Apparel</span>
                <span>Fitness</span>
                <span>Supplements</span>
              </div>
              <span className="btn hbtn">
                Explore ecom cases <i>&#8599;</i>
              </span>
            </div>
          </Link>
        </div>
        <section className="sx-sec lt-more" aria-labelledby="cs-sum-h">
          <h2 id="cs-sum-h">Case study results by industry</h2>
          <div className="seo-prose">
            <p>One headline result per industry. Each link opens that industry&apos;s case studies with the full numbers and screenshots.</p>
            <div className="table-wrap"><table>
              <thead><tr><th>Industry</th><th>Headline result</th></tr></thead>
              <tbody>
                <tr><td><Link href="/case-studies/roofing-lead-generation">Roofing</Link></td><td>1,068 leads at $17.40 cost per lead</td></tr>
                <tr><td><Link href="/case-studies/hvac-lead-generation">HVAC</Link></td><td>5,628 appointments booked</td></tr>
                <tr><td><Link href="/case-studies/solar-home-services-lead-generation">Solar and home services</Link></td><td>337 appointments booked</td></tr>
                <tr><td><Link href="/case-studies/mva-personal-injury-lead-generation">MVA and personal injury</Link></td><td>$388K revenue on $20K ad spend</td></tr>
                <tr><td><Link href="/case-studies/mortgage-insurance-lead-generation">Mortgage and insurance</Link></td><td>$65K+ revenue on $5,300 ad spend</td></tr>
                <tr><td><Link href="/case-studies/med-spa-marketing">Med spa</Link></td><td>$639K in revenue</td></tr>
                <tr><td><Link href="/case-studies/real-estate-lead-generation">Real estate</Link></td><td>247 leads at $16.48 cost per lead</td></tr>
                <tr><td><Link href="/case-studies/coaching-consulting-funnels">Coaching and consulting</Link></td><td>$116K revenue on $2,214 ad spend</td></tr>
                <tr><td><Link href="/case-studies/agency-saas-lead-generation">Agencies and SaaS</Link></td><td>235 new clients signed</td></tr>
                <tr><td><Link href="/scalelowticket">Low ticket offers</Link></td><td>$847,307 collected at 3.32x ROAS</td></tr>
                <tr><td><Link href="/milliondollarcasestudy">High ticket consulting</Link></td><td>$1.52M in 19 months</td></tr>
                <tr><td><Link href="/case-studies/shopify-dtc-ecommerce">DTC and Shopify</Link></td><td>$1.6M in sales at 4.2x ROAS</td></tr>
                <tr><td><Link href="/case-studies/fashion-apparel-ecommerce">Fashion and apparel</Link></td><td>$53K a month in sales at 4.41x ROAS</td></tr>
                <tr><td><Link href="/case-studies/supplements-fitness-ecommerce">Supplements and fitness</Link></td><td>$166K in one month</td></tr>
              </tbody>
            </table></div>
            <p>Every result in one list: <Link href="/case-studies/all">all case studies</Link>.</p>
          </div>
        </section>

        <div style={{ textAlign: "center", padding: "clamp(60px,8vw,100px) 0 40px" }}>
          <p className="lead" style={{ margin: "0 auto 24px", textAlign: "center" }}>
            Want your campaign on this page?
          </p>
          <div className="kact" style={{ justifyContent: "center" }}>
            <Link className="btn o" href="/book-a-call">
              Build my funnel <i>&#8599;</i>
            </Link>
            <WhatsAppCta path="/case-studies" />
          </div>
        </div>
      </div>
      <IndustryLinks />
      <PageFaq faqs={[PAGE_QUICK["case-studies"], ...PAGE_FAQS["case-studies"]]} path="/case-studies" eyebrow="About these results" />
      <JournalPreview
        id="journal"
        eyebrow="From the journal"
        title={<>How we get these <span className="it">results</span>.</>}
        slugs={["ai-sales-funnels-voice-lead-qualification-2026", "how-to-reduce-cost-per-lead", "low-ticket-self-liquidating-offer-funnel-847k-breakdown"]}
      />
      <RealClientResults />
      <VideoTestimonials />
      <RoboSection />
    </>
  );
}
