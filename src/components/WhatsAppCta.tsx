import { whatsappHref, whatsappMessage } from "@/lib/whatsapp";

/**
 * Inline WhatsApp button for server-rendered pages. The first message names
 * the page, like the floating button. Clicks are counted by the site-wide
 * listener in Analytics.tsx (GA4, Meta and the on-site click counter).
 */
export default function WhatsAppCta({
  path,
  topic = "",
  label = "WhatsApp us",
  style,
}: {
  path: string;
  topic?: string;
  label?: string;
  style?: React.CSSProperties;
}) {
  return (
    <a className="btn wa" href={whatsappHref(whatsappMessage(path, topic))} target="_blank" rel="noopener" style={style}>
      {label} <i>&#8599;</i>
    </a>
  );
}
