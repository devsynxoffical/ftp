import { BRAND_DESCRIPTION } from "@/data/brand";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import WebMcpTools from "@/components/WebMcpTools";
import { CASE_INDUSTRIES } from "@/data/caseIndustries";
import { CASE_INDEX } from "@/data/casePages";

/** Case study hubs for the header menu, computed once on the server. */
const CASE_HUBS = CASE_INDUSTRIES.map((i) => ({
  href: `/case-studies/${i.slug}`,
  label: i.hubTitle.replace(/ Case Studies$/, "").replace(/ Lead Generation$/, ""),
  count: CASE_INDEX.filter((c) => c.industry === i.slug).length,
}));
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Analytics from "@/components/Analytics";
import { AUTHORS } from "@/data/authors";
import Script from "next/script";

const META_PIXEL_ID = "1815678279748077";

const BASE_URL = "https://www.funnelsthatprint.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Sales Funnel Builder and AI Automation | Funnels That Print",
    template: "%s | Funnels That Print",
  },
  description:
    "Sales funnel builder and agency for done-for-you funnels, AI receptionists and GoHighLevel automation. 275+ documented results, live in 5 to 10 days.",
  keywords: [
    "sales funnel builder",
    "sales funnel agency",
    "marketing funnel agency",
    "sales funnel consultant",
    "funnel agency",
    "AI answering service",
    "AI receptionist",
    "AI appointment setter",
    "AI lead follow up",
    "GoHighLevel expert",
    "GoHighLevel automation",
    "marketing automation agency",
    "AI receptionist for HVAC",
    "AI receptionist for plumbers",
    "AI receptionist for contractors",
    "AI receptionist for real estate",
    "speed to lead automation",
    "Funnels That Print",
  ],
  authors: [{ name: "Funnels That Print Team", url: BASE_URL }],
  creator: "Funnels That Print",
  publisher: "Funnels That Print",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: BASE_URL,
    types: {
      "application/rss+xml": `${BASE_URL}/feed.xml`,
      "text/markdown": `${BASE_URL}/md/index.md`,
    },
  },
  openGraph: {
    title: "Sales Funnel Builder and AI Automation | Funnels That Print",
    description:
      "Sales funnel builder and agency for done-for-you funnels, AI receptionists and GoHighLevel automation. 275+ documented results, live in 5 to 10 days.",
    url: BASE_URL,
    siteName: "Funnels That Print",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/img/og/funnels-that-print-og.jpg",
        width: 1200,
        height: 630,
        alt: "Funnels That Print: sales funnel, CRM automation and AI calling agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sales Funnel Builder and AI Automation | Funnels That Print",
    description:
      "Sales funnel builder and agency for done-for-you funnels, AI receptionists and GoHighLevel automation. 275+ documented results, live in 5 to 10 days.",
    images: ["/img/og/funnels-that-print-og.jpg"],
    creator: "@funnelsthatprint",
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "eiVneK8fO6fm24Qej8CRqkYHetGG1ZSQfG6oIxjf0UI",
  },
  category: "technology",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ff5a1f",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Funnels That Print",
      alternateName: ["FTP", "FunnelsThatPrint"],
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/favicon-512.png`,
        width: 512,
        height: 512,
      },
      image: `${BASE_URL}/img/og/funnels-that-print-og.jpg`,
      description: BRAND_DESCRIPTION,
      slogan: "Funnels, automation and AI calling, built around booked calls.",
      foundingDate: "2019",
      // sameAs intentionally omitted: linkedin.com/company/funnelsthatprint and
      // x.com/funnelsthatprint return 404. Add real profile URLs here once they exist.
      // The phone number is the WhatsApp line already published on every page
      // (src/lib/whatsapp.ts) and in llms.txt.
      telephone: "+91-96256-95456",
      email: "info@funnelsthatprint.com",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales & client strategy",
        telephone: "+91-96256-95456",
        email: "info@funnelsthatprint.com",
        availableLanguage: ["English"],
        url: `${BASE_URL}/book-a-call`,
      },
      knowsAbout: [
        "AI Receptionist",
        "AI Answering Service",
        "AI Appointment Setter",
        "Speed to Lead Automation",
        "GoHighLevel White Label",
        "Med Spa Lead Generation",
        "Sales Funnel Architecture",
        "Conversion Rate Optimization",
        "High-Ticket Client Acquisition",
        "Low-Ticket Self-Liquidating Offer (SLO) Funnels",
        "CRM Automation & Workflows",
        "AI Calling Agents & Conversational AI",
        "Meta Conversion API (CAPI)",
        "Direct Response Copywriting",
      ],
      founder: [
        { "@id": `${BASE_URL}/#person-gaurav` },
        { "@id": `${BASE_URL}/#person-rahul` },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      areaServed: ["US", "GB", "CA", "AU", "AE", "Worldwide"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Funnel Systems & Automations",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Turnkey High-Ticket Acquisition Funnels",
              description:
                "Engineered VSL funnels, dynamic application filters, and qualification pipelines that turn cold traffic into high-ticket appointments.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Low-Ticket Front Door Scaling Systems",
              description:
                "Self-liquidating acquisition funnels with frictionless checkout, order bumps, and post-purchase backend upsells.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Full-Stack CRM & Multi-Touch Automation",
              description:
                "Speed-to-lead nurturing, SMS/email sequences, calendar sync, and no-show recovery flows built in GoHighLevel and major CRMs.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "24/7 Autonomous AI Voice Calling Agents",
              description:
                "Conversational voice agents that call new leads within 60 seconds, qualify prospects, and book calendar meetings automatically.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: `${BASE_URL}/`,
      name: "Funnels That Print",
      alternateName: ["FTP", "FunnelsThatPrint", "funnelsthatprint.com"],
      description:
        "Turn traffic into qualified sales calls with high-converting funnels, CRM automations, and AI calling agents.",
      publisher: {
        "@id": `${BASE_URL}/#organization`,
      },
      inLanguage: "en-US",
    },
    ...Object.values(AUTHORS).map((a) => ({
      "@type": "Person",
      "@id": `${BASE_URL}/#person-${a.id}`,
      name: a.name,
      jobTitle: a.role,
      description: a.bio,
      image: `${BASE_URL}${a.avatar}`,
      url: `${BASE_URL}/team/${a.slug}`,
      knowsAbout: a.expertise,
      worksFor: { "@id": `${BASE_URL}/#organization` },
      ...(a.sameAs.length ? { sameAs: a.sameAs } : {}),
    })),
    {
      "@type": "ProfessionalService",
      "@id": `${BASE_URL}/#service`,
      name: "Funnels That Print: Acquisition & Automation Agency",
      url: BASE_URL,
      image: `${BASE_URL}/img/og/funnels-that-print-og.jpg`,
      priceRange: "$999 to $1,999 one-time builds",
      telephone: "+91-96256-95456",
      email: "info@funnelsthatprint.com",
      description:
        "Custom conversion journeys built around your offer, audience, and sales process. From first click to booked call.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      areaServed: ["US", "GB", "CA", "AU", "AE", "Worldwide"],
      parentOrganization: { "@id": `${BASE_URL}/#organization` },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Context"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        <SmoothScroll>
          <Navbar caseHubs={CASE_HUBS} />
          <WebMcpTools />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
