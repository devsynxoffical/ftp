import type { SeoPage } from "./types";

/**
 * German-language version of the Germany country page (owner approved, 7 Dec 2026).
 * It is the only non-English page on the site. Same facts as the English page at
 * /ai-answering-service/germany: prices in US dollars as published, no German
 * client result claimed, the team works in English. The two pages point at each
 * other with hreflang (see `alternates`). No em dashes. Rule summaries are
 * general information, not legal advice.
 */
const EXT = 'rel="nofollow noopener" target="_blank"';

export const GERMANY_HREFLANG = [
  { hreflang: "en", path: "/ai-answering-service/germany" },
  { hreflang: "de", path: "/ai-answering-service/deutschland" },
  { hreflang: "x-default", path: "/ai-answering-service/germany" },
];

export const INTERNATIONAL_DE_PAGES: SeoPage[] = [
  {
    path: "/ai-answering-service/deutschland",
    kind: "location",
    lang: "de",
    alternates: GERMANY_HREFLANG,
    keyword: "ki-telefonassistent",
    serviceType: "KI-Telefonassistent",
    area: { name: "Deutschland", type: "Country" },
    title: "KI-Telefonassistent für Unternehmen in Deutschland",
    description: "KI-Telefonassistent für Unternehmen in Deutschland: Anrufe rund um die Uhr annehmen, Fragen beantworten und Termine buchen. Einmaliger Festpreis.",
    eyebrow: "Deutschland",
    h1: "KI-Telefonassistent für Unternehmen in Deutschland",
    intro:
      'Sie suchen einen <strong>KI-Telefonassistenten</strong> für ein Unternehmen, das Anrufe auf Deutsch, Englisch oder in beiden Sprachen erhält? Unser KI-Telefonservice nimmt jeden Anruf rund um die Uhr an, beantwortet häufige Fragen, trägt den Termin in Ihren Kalender ein und schickt Ihrem Team eine Zusammenfassung. Er eignet sich für internationale Firmen mit deutschen Kunden und für deutsche Betriebe, die außerhalb der Geschäftszeiten erreichbar sein wollen. Wir arbeiten mit Ihnen auf Englisch, die Einrichtung kostet einen einmaligen Festpreis, und die meisten Systeme sind in 5 bis 10 Werktagen startklar. <a href="/ai-answering-service/germany" hreflang="en" lang="en">Read this page in English</a>.',
    quick: {
      q: "Wie funktioniert ein KI-Telefonassistent für ein Unternehmen in Deutschland?",
      a: "Sie leiten verpasste Anrufe oder Anrufe außerhalb der Geschäftszeiten von Ihrer deutschen Nummer an die KI weiter. Sie meldet sich sofort, folgt Ihrem Gesprächsleitfaden in der gewählten Sprache, bucht den Termin in mitteleuropäischer Zeit und sendet eine Zusammenfassung. Anrufe, die einen Menschen brauchen, werden an Ihr Team durchgestellt.",
    },
    sections: [
      {
        h2: "Was in Deutschland anders ist",
        html: `<ul>
<li><strong>Sprache und Ton.</strong> Anrufer in Deutschland erwarten das förmliche „Sie" und einen klaren, direkten Stil. Wir schreiben den Leitfaden mit Ihnen auf Englisch, lassen ihn übersetzen und testen deutsche Anrufe mit Muttersprachlern, bevor ein echter Kunde anruft. Die Qualität deutscher Stimmen hängt von der Plattform ab, deshalb prüfen wir zuerst, was Ihr System unterstützt.</li>
<li><strong>Eine Zeitzone.</strong> Der Assistent arbeitet nach mitteleuropäischer Zeit und berücksichtigt die Umstellung auf Sommerzeit.</li>
<li><strong>Ihre Nummer bleibt.</strong> Deutsche Festnetz- und Mobilfunknummern mit der Vorwahl +49 lassen sich an die KI weiterleiten.</li>
<li><strong>Datenschutz hat hohen Stellenwert.</strong> Einwilligung und Aufzeichnung werden von Anfang an eingeplant und nicht nachträglich ergänzt.</li>
</ul>`,
      },
      {
        h2: "Rechtliche Punkte in Deutschland",
        html: `<p>Dies ist ein allgemeiner Überblick und keine Rechtsberatung. Das deutsche Recht ist in diesem Bereich streng, lassen Sie Ihre Einrichtung daher von Ihrer eigenen Rechtsberatung prüfen.</p>
<ul>
<li><strong>Eingehende Anrufe annehmen</strong> ist der Kern der Leistung. Der Anrufer hat sich selbst entschieden, Sie anzurufen.</li>
<li><strong>Werbeanrufe bei Verbrauchern</strong> setzen nach dem Gesetz gegen den unlauteren Wettbewerb (UWG) die vorherige ausdrückliche Einwilligung voraus. Die <a href="https://www.bundesnetzagentur.de/" ${EXT}>Bundesnetzagentur</a> nimmt Beschwerden über unerlaubte Telefonwerbung entgegen und kann Bußgelder verhängen. Rückrufe richten wir nur für Kontakte ein, deren Einwilligung dokumentiert ist.</li>
<li><strong>Gespräche aufzeichnen</strong> erfordert in der Regel die Einwilligung der Gesprächsteilnehmer. Standardmäßig kann der Assistent ohne Tonaufzeichnung laufen und nur die Buchungsdaten speichern.</li>
<li><strong>Personenbezogene Daten</strong> fallen unter die DSGVO. Fragen Sie, wo Aufzeichnungen und Transkripte gespeichert werden, welche KI-Anbieter sie verarbeiten und wie lange sie aufbewahrt werden. Wir beantworten diese Fragen für Ihre Einrichtung schriftlich.</li>
</ul>`,
      },
      {
        h2: "Für wen es sich in Deutschland eignet",
        html: `<ul>
<li><strong>Internationale Unternehmen mit deutschen Kunden,</strong> die Anrufe auf Deutsch annehmen wollen, ohne ein Büro vor Ort zu eröffnen.</li>
<li><strong>Handwerk und Haustechnik:</strong> Heizungs-, Sanitär- und Elektrobetriebe, die auf der Baustelle Anrufe verpassen. Der Gesprächsablauf entspricht unserem <a href="/ai-receptionist/hvac" hreflang="en">HVAC answering service</a> (Seite auf Englisch).</li>
<li><strong>Praxen und Kliniken:</strong> nur Terminbuchung und Terminverschiebung, keine medizinische Beratung.</li>
<li><strong>Immobilien und Kanzleien:</strong> Anfragen aufnehmen und Rückrufe buchen. Mehr dazu auf der Seite <a href="/ai-receptionist" hreflang="en">AI receptionist</a> (auf Englisch).</li>
</ul>`,
      },
      {
        h2: "Preise für Unternehmen in Deutschland",
        html: `<p>Die Preise sind für Unternehmen in Deutschland dieselben wie für unsere Kunden in den USA und werden in US-Dollar berechnet: einmalig 999 US-Dollar nur für das Design, 1.499 US-Dollar für Design, Texte und den kompletten Aufbau oder 1.999 US-Dollar für das Gesamtpaket mit Funnel, CRM, KI-Rezeption und Automatisierungen. Ihre Bank oder Kreditkarte rechnet zum Tageskurs in Euro um. Gesprächsminuten zahlen Sie direkt an die Sprachplattform nach deren Nutzungstarif, und wir berechnen keine monatliche Gebühr. Alle Einzelheiten stehen auf der <a href="/pricing" hreflang="en">Preisseite</a> (auf Englisch).</p>`,
      },
      {
        h2: "Unsere Erfahrung in Deutschland, offen gesagt",
        html: `<p>Wir haben bisher kein Ergebnis eines deutschen Kunden veröffentlicht, und wir geben Zahlen aus den USA nicht als deutsche Zahlen aus. Die meisten veröffentlichten Fallstudien stammen von Unternehmen in den USA, einige aus Kanada, Großbritannien und Australien. Unser Team arbeitet auf Englisch: Das Erstgespräch, die Projektkommunikation und die Verträge sind auf Englisch, und der Rest dieser Website ist ebenfalls auf Englisch. Wenn Sie einen deutschsprachigen Ansprechpartner oder deutsche Verträge brauchen, sagen Sie es im ersten Gespräch, damit wir ehrlich sagen können, ob wir zu Ihnen passen. Die Seite <a href="/ai-answering-service" hreflang="en">AI answering service</a> beschreibt die gesamte Leistung auf Englisch.</p>`,
      },
    ],
    proof: {
      heading: "Veröffentlichte Ergebnisse derselben Systeme (überwiegend Kunden in den USA)",
      items: [
        { value: "5.628", label: "gebuchte Termine für einen Heizungs- und Klimabetrieb", href: "/case-studies/hvac-5628-appointments-booked" },
        { value: "247", label: "Immobilien-Leads zu je 16,48 US-Dollar", href: "/case-studies/real-estate-247-leads-at-16-48-cpl" },
        { value: "1.011", label: "Leads für ein Medical Spa", href: "/case-studies/med-spa-1011-leads" },
      ],
      more: { label: "Alle Fallstudien (auf Englisch)", href: "/case-studies/all" },
    },
    faqs: [
      { q: "Kann die KI Anrufe auf Deutsch annehmen?", a: "Deutsche Stimmen sind auf aktuellen Sprachplattformen verfügbar. Die Qualität hängt von der Plattform ab und davon, wie Namen und Zahlen ausgesprochen werden. Wir prüfen, was Ihr System unterstützt, übersetzen den Leitfaden und testen Anrufe mit deutschen Muttersprachlern, bevor ein echter Anrufer die KI hört. Unklare Anrufe werden an Ihr Team durchgestellt." },
      { q: "Ist ein KI-Telefonassistent mit der DSGVO vereinbar?", a: "Er lässt sich mit Blick auf die DSGVO einrichten: mit einem klaren Hinweis für Anrufer, einer begrenzten Aufbewahrungsfrist und schriftlichen Angaben dazu, wo Daten gespeichert werden und wer sie verarbeitet. Ob Ihr konkreter Einsatz zulässig ist, ist eine Rechtsfrage für Ihre Datenschutzberatung. Dies sind nur allgemeine Informationen." },
      { q: "Kann der Assistent in Deutschland Verkaufsanrufe tätigen?", a: "Nur mit Vorsicht. Werbeanrufe bei Verbrauchern setzen nach deutschem Recht die vorherige ausdrückliche Einwilligung voraus. Ausgehende Anrufe richten wir daher nur für Kontakte ein, deren Einwilligung dokumentiert ist, zum Beispiel wenn jemand um einen Rückruf gebeten hat. Kaltakquise bei Verbrauchern richten wir für den deutschen Markt nicht ein." },
      { q: "Arbeiten Sie auf Deutsch?", a: "Unser Team arbeitet auf Englisch. Der Assistent selbst kann auf Deutsch eingerichtet werden, und der Leitfaden wird übersetzt und mit Muttersprachlern getestet. Wenn Sie einen deutschsprachigen Projektleiter oder Verträge auf Deutsch brauchen, sagen Sie es uns im ersten Gespräch, damit wir offen sagen können, ob wir passen." },
      { q: "Wird der Preis in Euro berechnet?", a: "Die Einrichtung wird in US-Dollar berechnet: 999, 1.499 oder 1.999 US-Dollar als einmaliger Festpreis. Ihre Bank oder Kreditkarte rechnet die Zahlung zum Tageskurs in Euro um. Gesprächsminuten rechnet die Sprachplattform nach ihrem Nutzungstarif ab, und wir berechnen keine monatliche Gebühr." },
    ],
    related: ["/ai-answering-service/germany", "/ai-answering-service", "/ai-receptionist", "/after-hours-answering-service", "/ai-answering-service/united-kingdom", "/ai-answering-service/uae"],
    parent: { name: "AI answering service", path: "/ai-answering-service" },
    updated: "2026-12-07",
  },
];
