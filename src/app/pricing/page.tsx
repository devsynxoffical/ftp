import SeoPageView, { seoMetadata } from "@/components/seo/SeoPageView";

export const metadata = seoMetadata("/pricing");

export default function Page() {
  return <SeoPageView path="/pricing" />;
}
