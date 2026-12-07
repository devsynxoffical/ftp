import SeoPageView, { seoMetadata } from "@/components/seo/SeoPageView";

export const metadata = seoMetadata("/seo-expert");

export default function Page() {
  return <SeoPageView path="/seo-expert" />;
}
