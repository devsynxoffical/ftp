"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { PHONE_HREF, PHONE_DISPLAY } from "@/lib/whatsapp";
import { SERVICE_COLUMNS, RESOURCE_COLUMNS, type NavColumn, type CaseHubLink } from "@/data/navMenu";

type MenuKey = "services" | "cases" | "resources";

const Chevron = () => (
  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M1 1.25L5 4.75L9 1.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function MegaColumns({ columns, onPick }: { columns: NavColumn[]; onPick: () => void }) {
  return (
    <>
      {columns.map((col) => (
        <div className="mm-col" key={col.title}>
          <span className="mm-h">{col.title}</span>
          <ul>
            {col.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={onPick}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {col.more && (
            <Link className="mm-more" href={col.more.href} onClick={onPick}>
              {col.more.label} <i aria-hidden="true">&rarr;</i>
            </Link>
          )}
        </div>
      ))}
    </>
  );
}

export default function Navbar({ caseHubs = [] }: { caseHubs?: CaseHubLink[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState<MenuKey | null>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  // Close any dropdown on route change
  useEffect(() => {
    setOpen(null);
  }, [pathname]);

  // Close on click outside or escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (pillRef.current && !pillRef.current.contains(e.target as Node)) setOpen(null);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const enter = (key: MenuKey) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpen(key);
  };
  const leave = () => {
    closeTimeoutRef.current = setTimeout(() => setOpen(null), 180);
  };
  const toggle = (key: MenuKey) => {
    // On hover-capable devices the menu is already open from mouseenter,
    // so a click must not toggle it closed again.
    const canHover = window.matchMedia("(hover: hover)").matches;
    setOpen((prev) => (canHover ? key : prev === key ? null : key));
  };
  const pick = () => setOpen(null);

  const ddProps = (key: MenuKey) => ({
    className: `dd mega ${open === key ? "open" : ""}`,
    onMouseEnter: () => enter(key),
    onMouseLeave: leave,
  });
  const trigger = (key: MenuKey, label: string, active: boolean) => (
    <button
      type="button"
      className={`dd-trigger ${active ? "active-page" : ""}`}
      onClick={(e) => {
        e.preventDefault();
        toggle(key);
      }}
      aria-expanded={open === key}
      aria-haspopup="true"
      aria-controls={`mm-${key}`}
    >
      {label}
      <Chevron />
    </button>
  );

  const isService = SERVICE_COLUMNS.some((c) => c.links.some((l) => l.href === pathname)) || pathname === "/services";
  const isCase = pathname.startsWith("/case") || pathname === "/milliondollarcasestudy" || pathname === "/scalelowticket";
  const isResource = ["/tools", "/templates", "/glossary", "/compare", "/funnels-for"].some((p) => pathname.startsWith(p));

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      const globalLenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
      if (globalLenis) globalLenis.stop();
    } else {
      document.body.style.overflow = "";
      const globalLenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
      if (globalLenis) globalLenis.start();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    let lastY = window.scrollY;
    const nav = document.getElementById("nav");
    if (!nav) return;

    const handleScroll = () => {
      const y = window.scrollY;
      nav.classList.toggle("hide", y > lastY && y > 400);
      nav.classList.toggle("scrolled", y > 15);
      lastY = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="nav" id="nav" aria-label="Main">
        <Link href="/" className="logo" onClick={closeMenu}>
          <i />
          <span>Funnels That Print</span>
        </Link>

        <div className="pill" ref={pillRef}>
          <div {...ddProps("services")}>
            {trigger("services", "Services", isService)}
            <div className="ddm mm" id="mm-services">
              <div className="mm-intro">
                <span className="mm-tag">Done for you</span>
                <p className="mm-title">Funnels, answering and automation, built for you.</p>
                <p className="mm-text">
                  Fixed one-time builds from $999, live in 5 to 10 business days. Every call answered 24/7 and every new
                  lead contacted within 60 seconds.
                </p>
                <div className="mm-stats">
                  <div><b>275+</b><span>documented results</span></div>
                  <div><b>5-10</b><span>days per build</span></div>
                </div>
                <div className="mm-cta">
                  <Link href="/pricing" onClick={pick}>See pricing</Link>
                  <Link href="/services" onClick={pick}>All services <i aria-hidden="true">&rarr;</i></Link>
                </div>
              </div>
              <MegaColumns columns={SERVICE_COLUMNS} onPick={pick} />
            </div>
          </div>

          <div {...ddProps("cases")}>
            {trigger("cases", "Case studies", isCase)}
            <div className="ddm mm mm-cases" id="mm-cases">
              <div className="mm-feat">
                <span className="mm-h">Flagship results</span>
                <Link
                  href="/milliondollarcasestudy"
                  className={`dd-item ${pathname === "/milliondollarcasestudy" ? "active" : ""}`}
                  onClick={pick}
                >
                  <div className="dd-head">
                    <span className="dd-title">High-Ticket Consulting</span>
                    <span className="dd-badge">$1.52M</span>
                  </div>
                  <span className="dd-sub">From cold traffic to $1.52M in 19 months &middot; Turnkey stack</span>
                </Link>
                <Link
                  href="/scalelowticket"
                  className={`dd-item ${pathname === "/scalelowticket" ? "active" : ""}`}
                  onClick={pick}
                >
                  <div className="dd-head">
                    <span className="dd-title">Low-Ticket Scaling System</span>
                    <span className="dd-badge">$847K</span>
                  </div>
                  <span className="dd-sub">$847,307 collected with self-liquidating front door</span>
                </Link>
                <Link href="/case-studies" className="dd-all" onClick={pick}>
                  <span>View all case studies (275+)</span>
                  <i aria-hidden="true">&rarr;</i>
                </Link>
              </div>
              <div className="mm-col mm-hubs">
                <span className="mm-h">Case studies by industry</span>
                <ul>
                  {caseHubs.map((h) => (
                    <li key={h.href}>
                      <Link href={h.href} onClick={pick}>
                        {h.label}
                        <span className="mm-n">{h.count}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link className="mm-more" href="/case-studies/all" onClick={pick}>
                  All case studies by industry <i aria-hidden="true">&rarr;</i>
                </Link>
              </div>
            </div>
          </div>

          <div {...ddProps("resources")}>
            {trigger("resources", "Resources", isResource)}
            <div className="ddm mm mm-res" id="mm-resources">
              <MegaColumns columns={RESOURCE_COLUMNS} onPick={pick} />
            </div>
          </div>

          <Link href="/pricing" className={pathname === "/pricing" ? "active" : ""}>
            Pricing
          </Link>
          <Link href="/blog" className={pathname.startsWith("/blog") ? "active" : ""}>
            Blog
          </Link>
        </div>

        <div className="nr">
          <Link
            className="btn"
            href="/book-a-call"
            style={{ height: 44 }}
            onClick={closeMenu}
          >
            Book a call <i>&#8599;</i>
          </Link>

          <button
            type="button"
            className="burger"
            id="mopen"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <s />
            <s />
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile / Tablet Menu */}
      <div
        id="menu"
        className={menuOpen ? "on" : ""}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="ml">
          <div className="big">
            Start a project <i>&rarr;</i>
          </div>

          <div className="mbrand">
            <div className="yl">
              <b>FTP</b>
              <div>
                <small>Funnels. Automation. Follow-up. AI.</small>
                <span className="mono" style={{ display: "block", marginTop: 8 }}>
                  Built around conversion
                </span>
              </div>
            </div>

            <div className="mlinks">
              <Link href="/funnel-builder" onClick={closeMenu}>
                Funnel &amp; page builds
              </Link>
              <Link href="/crm-automation" onClick={closeMenu}>
                Automation &amp; follow-up
              </Link>
              <Link href="/ai-voice-agents" onClick={closeMenu}>
                AI calling agent
              </Link>
            </div>
          </div>
        </div>

        <div className="mr">
          <div className="pic">
            <Image
              src="/img/gen/menu.webp"
              alt="Funnels That Print team work"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="mnav">
            <nav>
              <Link href="/" onClick={closeMenu}>
                Home
              </Link>
              <Link href="/services" onClick={closeMenu}>
                Services
              </Link>
              <Link href="/#process" onClick={closeMenu}>
                Process
              </Link>
              <Link href="/case-studies" onClick={closeMenu}>
                Case studies
              </Link>
              <Link href="/pricing" onClick={closeMenu}>
                Pricing
              </Link>
              <Link href="/blog" onClick={closeMenu}>
                Blog
              </Link>
              <Link href="/book-a-call" onClick={closeMenu}>
                Book a call
              </Link>
              <Link href="/contact" className="dim" onClick={closeMenu}>
                Contact
              </Link>
            </nav>

            <div className="mexp">
              <details>
                <summary>Services</summary>
                {SERVICE_COLUMNS.map((col) => (
                  <div className="mexp-g" key={col.title}>
                    <span className="mono">{col.title}</span>
                    {col.links.map((l) => (
                      <Link key={l.href} href={l.href} onClick={closeMenu}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </details>
              <details>
                <summary>Case studies</summary>
                <div className="mexp-g">
                  <span className="mono">By industry</span>
                  {caseHubs.map((h) => (
                    <Link key={h.href} href={h.href} onClick={closeMenu}>
                      {h.label}
                    </Link>
                  ))}
                </div>
              </details>
              <details>
                <summary>Resources</summary>
                {RESOURCE_COLUMNS.map((col) => (
                  <div className="mexp-g" key={col.title}>
                    <span className="mono">{col.title}</span>
                    {col.links.map((l) => (
                      <Link key={l.href} href={l.href} onClick={closeMenu}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </details>
            </div>

            <div className="mfoot">
              <div>
                <span className="mono">Company</span>
                <Link href="/about" onClick={closeMenu}>
                  About us
                </Link>
                <br />
                <Link href="/book-a-call" onClick={closeMenu}>
                  Book a call
                </Link>
              </div>
              <div>
                <span className="mono">Reach out</span>
                <a href="mailto:info@funnelsthatprint.com">info@funnelsthatprint.com</a>
                <br />
                <a href={PHONE_HREF}>Call {PHONE_DISPLAY}</a>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="mclose"
            id="mclose"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>
      </div>
    </>
  );
}
