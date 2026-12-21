"use client";

import { useEffect, useRef, useState } from "react";
import { SOCIAL_PROFILES } from "@/data/brand";
import type { ReactNode } from "react";

/** Simple brand marks for the footer social links, drawn on a 24px grid. */
const SOCIAL_ICONS: Record<string, ReactNode> = {
  LinkedIn: (
    <path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6c.6-1.1 1.9-1.9 3.7-1.9 3.3 0 4 2.1 4 5V21h-4v-5.6c0-1.4-.4-2.4-1.7-2.4-1.4 0-1.8 1-1.8 2.4V21h-4z" />
  ),
  Facebook: (
    <path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21z" />
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.8" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none" />
    </g>
  ),
  YouTube: (
    <path fill="currentColor" fillRule="evenodd" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" />
  ),
};
import Link from "next/link";
import { submitLead } from "@/lib/submitLead";
import { track } from "@/lib/track";
import { PHONE_HREF, PHONE_DISPLAY, whatsappHref, whatsappMessage } from "@/lib/whatsapp";
import { usePathname } from "next/navigation";
import { currentH1 } from "@/components/WhatsAppButton";
import PreferredSourceButton from "@/components/PreferredSourceButton";

export interface FooterLink {
  href: string;
  label: string;
}

/**
 * Interactive part of the footer. The guide and industry links are passed in
 * from the server component in Footer.tsx, so the blog and case data never
 * ship to the browser.
 */

export default function FooterClient({ latestGuides }: { latestGuides: FooterLink[] }) {
  const pathname = usePathname() || "/";
  const footRef = useRef<HTMLElement>(null);
  const fwRef = useRef<HTMLDivElement>(null);
  const fstartRef = useRef<HTMLAnchorElement>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [nlError, setNlError] = useState("");

  useEffect(() => {
    const foot = footRef.current;
    const fw = fwRef.current;
    const fstart = fstartRef.current;
    if (!foot || !fw || !fstart) return;

    // Split text into spans for staggered hover effect
    const text = "Start a project";
    // Each word is wrapped so a line break can only happen between words,
    // never between the letter spans of one word.
    fw.innerHTML = text
      .split(" ")
      .map(
        (word) =>
          `<span class="fwrd">${[...word]
            .map((c) => `<span>${c}</span>`)
            .join("")}</span>`
      )
      .join(" ");

    const fit = () => {
      fw.style.fontSize = "100px";
      const cs = getComputedStyle(fstart);
      const arr = fstart.querySelector(".arr");
      const arrWidth = arr ? arr.getBoundingClientRect().width : 90;
      const av =
        fstart.clientWidth -
        parseFloat(cs.paddingLeft) -
        parseFloat(cs.paddingRight) -
        arrWidth -
        30;
      const calculated = Math.max(
        28,
        Math.min(220, Math.floor(100 * (av / fw.scrollWidth)))
      );
      fw.style.fontSize = `${calculated}px`;
    };

    fit();
    window.addEventListener("resize", fit);
    if (document.fonts) {
      document.fonts.ready.then(fit);
    }

    // Pointer move radial glow
    let mx = 0;
    let my = 0;
    let ticking = false;

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const r = foot.getBoundingClientRect();
          foot.style.setProperty("--mx", `${mx - r.left}px`);
          foot.style.setProperty("--my", `${my - r.top}px`);
        });
      }
    };

    foot.addEventListener("pointermove", onPointerMove);

    return () => {
      window.removeEventListener("resize", fit);
      foot.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const scrollToTop = () => {
    const globalLenis = (window as unknown as { lenis?: { scrollTo: (y: number, opts: object) => void } }).lenis;
    if (globalLenis) {
      globalLenis.scrollTo(0, { duration: 1.6 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem("nl-e") as HTMLInputElement | null;
    const email = input?.value.trim() || "";
    if (!email) return;
    const err = await submitLead({ type: "newsletter", email });
    if (err) {
      setNlError(err);
      return;
    }
    setNlError("");
    setSubscribed(true);
    track("generate_lead", { method: "newsletter_footer", page_path: window.location.pathname });
  };

  return (
    <footer className="foot" id="foot" ref={footRef}>
      <a
        className="fstart"
        href="mailto:info@funnelsthatprint.com"
        id="fstart"
        ref={fstartRef}
      >
        <div className="fw" id="fw" ref={fwRef}>
          Start a project
        </div>
        <svg className="arr" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M30 70 L70 30 M40 30 H70 V60" />
        </svg>
      </a>

      <div className="fg">
        <div className="fbr">
          <div>
            <div className="mk">
              FTP<sup>&reg;</sup>
            </div>
            <div className="ico">
              <a href="#top" aria-label="Home">
                &#10033;
              </a>
              <a href="#services" aria-label="Services">
                &#9673;
              </a>
              <Link href="/case-studies" aria-label="Case studies">
                &lt;/&gt;
              </Link>
            </div>
          </div>
          <div>
            <p className="fbrh">
              Funnels, automation, follow-up and AI calling, built around booked
              calls.
            </p>
            <div className="cp">
              &copy; 2026 Funnels That Print. All rights reserved.
            </div>
          </div>
        </div>

        <nav className="flk" aria-label="Footer">
          <Link href="/#services">
            Services <i>&#8599;</i>
          </Link>
          <Link href="/#process">
            Process <i>&#8599;</i>
          </Link>
          <Link href="/case-studies">
            Case studies <i>&#8599;</i>
          </Link>
          <Link href="/pricing">
            Pricing <i>&#8599;</i>
          </Link>
          <Link href="/blog">
            Journal <i>&#8599;</i>
          </Link>
          <Link href="/book-a-call">
            Book a call <i>&#8599;</i>
          </Link>
          <Link href="/contact">
            Contact <i>&#8599;</i>
          </Link>
          <a
            className="wa-foot"
            href={whatsappHref(whatsappMessage(pathname, ""))}
            target="_blank"
            rel="noopener"
            onClick={(e) => {
              // Name the page topic in the opening message, like the floating button.
              e.currentTarget.href = whatsappHref(whatsappMessage(pathname, currentH1()));
            }}
          >
            WhatsApp us <i>&#8599;</i>
          </a>
        </nav>

        <div className="ffl fjournal">
          <span className="fh">Latest guides</span>
          {latestGuides.map((g) => (
            <Link key={g.href} href={g.href}>
              {g.label}
            </Link>
          ))}
        </div>

        <div className="ffl">
          <span className="fh">Company</span>
          <Link href="/about">About us</Link>
          <Link href="/team/gaurav-kapoor">Gaurav Kapoor</Link>
          <Link href="/team/rahul-kapoor">Rahul Kapoor</Link>
          <Link href="/book-a-call">Book a call</Link>
        </div>

        <div className="fnl">
          <div className="gh" aria-hidden="true">
            Stay ahead
          </div>
          <img
            className="env"
            src="/img/x/envelope.webp"
            alt=""
            loading="lazy"
          />
          <div className="nb">
            <span className="fh">Newsletter</span>
            <p>
              Subscribe for funnel teardowns and new case studies, once a
              month.
            </p>
          </div>
          <form id="nl" onSubmit={handleSubscribe}>
            {subscribed ? (
              <span style={{ padding: "13px 18px", color: "var(--lime)" }}>
                Thanks, you are on the list.
              </span>
            ) : (
              <>
                <input
                  id="nl-e"
                  name="nl-e"
                  aria-label="Your email"
                  type="email"
                  placeholder="Your Email"
                  required
                />
                <button type="submit">Join</button>
                {nlError && <span role="alert" className="nl-err">{nlError}</span>}
              </>
            )}
          </form>
        </div>
      </div>

      <div className="freach">
        <div>
          <span className="fh">Direct reach</span>
          <a className="femail" href="mailto:info@funnelsthatprint.com">
            info@funnelsthatprint.com
          </a>
          <a className="fphone" href={PHONE_HREF}>
            Call {PHONE_DISPLAY}
          </a>
          <div className="fsoc" aria-label="Social profiles">
            {SOCIAL_PROFILES.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener me" aria-label={`Funnels That Print on ${p.name}`} title={p.name}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
                  {SOCIAL_ICONS[p.name]}
                </svg>
              </a>
            ))}
          </div>
          <PreferredSourceButton className="gps-foot" />
        </div>
        <div className="fmeta">
          <span>Available for select projects</span>
          <span>Based in the US &amp; global</span>
          <button type="button" id="ftop" onClick={scrollToTop}>
            Back to top &uarr;
          </button>
        </div>
      </div>
    </footer>
  );
}
