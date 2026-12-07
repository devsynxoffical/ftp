import SeoPageView, { seoMetadata } from "@/components/seo/SeoPageView";

export const metadata = seoMetadata("/aeo-expert");

export default function Page() {
  return <SeoPageView path="/aeo-expert" />;
}
