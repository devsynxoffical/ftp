import SeoPageView, { seoMetadata } from "@/components/seo/SeoPageView";

export const metadata = seoMetadata("/geo-expert");

export default function Page() {
  return <SeoPageView path="/geo-expert" />;
}
