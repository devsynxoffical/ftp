import SeoPageView, { seoMetadata } from "@/components/seo/SeoPageView";

export const metadata = seoMetadata("/funnel-builder");

export default function Page() {
  return <SeoPageView path="/funnel-builder" />;
}
