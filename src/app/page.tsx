import Hero from "@/components/Hero";
import LogoTicker from "@/components/LogoTicker";
import LiveAutomation from "@/components/LiveAutomation";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import WhoSection from "@/components/WhoSection";
import PortfolioFoldfolio from "@/components/PortfolioFoldfolio";
import FeaturedCases from "@/components/FeaturedCases";
import { FEATURED_CASES } from "@/data/siteContent";
import { getCaseHref } from "@/data/casePages";
import RealClientResults from "@/components/RealClientResults";
import VideoTestimonials from "@/components/VideoTestimonials";
import TeamSection from "@/components/TeamSection";
import PricingSection from "@/components/PricingSection";
import AdvantageFlow from "@/components/AdvantageFlow";
import FAQSection from "@/components/FAQSection";
import RoboSection from "@/components/RoboSection";
import { HOME_FAQ_SCHEMA } from "@/data/homeFaqSchema";
import JournalPreview from "@/components/JournalPreview";
import BookingCta from "@/components/BookingCta";
import Loader from "@/components/Loader";
import { HOME_SERVICE_SCHEMA } from "@/components/seo/HomeSeoBlocks";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_FAQ_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_SERVICE_SCHEMA) }}
      />
      {/* Brand intro plays on the home page only, so organic landing pages render immediately. */}
      <Loader />
      <Hero />
      <LogoTicker />
      <LiveAutomation />
      <ServicesSection />
      <ProcessSection />
      <WhoSection />
      <PortfolioFoldfolio />
      <FeaturedCases hrefs={Object.fromEntries(FEATURED_CASES.map((c) => [c.slug, getCaseHref(c.slug)]))} />
      <RealClientResults />
      <VideoTestimonials />
      <TeamSection />
      <PricingSection />
      <AdvantageFlow />
      <JournalPreview
        slugs={["ai-sales-funnels-voice-lead-qualification-2026", "ai-appointment-setter-voice-agent-cost-setup-results", "gohighlevel-vs-clickfunnels-lead-generation-2026"]}
        more={[
          { href: "/blog/sales-funnel-examples", label: "sales funnel examples with real numbers" },
          { href: "/blog/sales-funnel-stages", label: "sales funnel stages" },
          { href: "/compare/gohighlevel-alternatives", label: "GoHighLevel alternatives" },
          { href: "/compare/clickfunnels-alternatives", label: "ClickFunnels alternatives" },
          { href: "/blog/ai-receptionist-cost", label: "AI receptionist cost" },
          { href: "/blog/how-to-choose-an-answering-service", label: "how to choose an answering service" },
          { href: "/lead-reactivation", label: "database lead reactivation" },
          { href: "/blog/business-calls-going-to-voicemail", label: "why business calls go to voicemail" },
          { href: "/ai-agents", label: "AI sales agents" },
          { href: "/services", label: "all services" },
        ]}
      />
      <BookingCta />
      <FAQSection />
      <RoboSection />
    </>
  );
}
