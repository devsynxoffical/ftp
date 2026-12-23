"use client";

import WhatsAppCta from "@/components/WhatsAppCta";
import { useState, useRef } from "react";
import Link from "next/link";
import RoboSection from "@/components/RoboSection";
import JournalPreview from "@/components/JournalPreview";
import PageFaq from "@/components/PageFaq";
import { PAGE_FAQS } from "@/data/pageFaqs";
import RealClientResults from "@/components/RealClientResults";
import VideoTestimonials from "@/components/VideoTestimonials";

export default function Case847KPage() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setPlaying(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  return (
    <>
      <div className="box">
      <section className="kc">
        <Link className="kback in" href="/">
          &larr; Back to home
        </Link>

        <div className="k2h">
          <div className="rv">
            <span className="tag">
              Case study 02 &middot; Coaching &amp; info-product backend
            </span>
            <h1>
              Low ticket funnel agency case study: <em data-to={847307} data-pre="$">$847,307</em> from a low-ticket front door.
            </h1>
            <p>
              A low ticket funnel agency builds the front end that pays for your
              ads: a $7 to $97 offer, sales page, checkout, order bump, upsell,
              buyer follow-up and purchase tracking. For this coaching client we
              rebuilt the funnel around a $27 product and turned $255,130 in ad
              spend into $847,307 collected.
            </p>
            <div className="hb">
              <Link className="btn o" href="/contact">
                Build my LTO funnel <i>&#8599;</i>
              </Link>
              <WhatsAppCta path="/scalelowticket" />
              <a className="btn w" href="#k2m">
                See the numbers
              </a>
            </div>
          </div>
        </div>

        <div className="vid k2v rv">
          <video
            ref={videoRef}
            src="https://storage.googleapis.com/msgsndr/HWyar6Z3u3aF6ydghkCx/media/695da2543a532d67105ad96c.mp4#t=0.5"
            poster="/img/x/scalelowticket-video.jpg"
            preload="metadata"
            playsInline
            controls={playing}
          />
          {!playing && (
            <div
              className="po"
              role="button"
              tabIndex={0}
              onClick={handlePlay}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") handlePlay();
              }}
              aria-label="Play case study video"
              style={{ background: "transparent" }}
            >
              <span className="pb">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="vl">Watch the client</span>
            </div>
          )}
        </div>

        <div className="k2g rv" id="k2m">
          <div className="g1">
            <span>Revenue collected</span>
            <div className="spark">
              <s style={{ "--i": 0, "--h": "18%" } as React.CSSProperties} />
              <s style={{ "--i": 1, "--h": "24%" } as React.CSSProperties} />
              <s style={{ "--i": 2, "--h": "22%" } as React.CSSProperties} />
              <s style={{ "--i": 3, "--h": "31%" } as React.CSSProperties} />
              <s style={{ "--i": 4, "--h": "36%" } as React.CSSProperties} />
              <s style={{ "--i": 5, "--h": "34%" } as React.CSSProperties} />
              <s style={{ "--i": 6, "--h": "45%" } as React.CSSProperties} />
              <s style={{ "--i": 7, "--h": "52%" } as React.CSSProperties} />
              <s style={{ "--i": 8, "--h": "49%" } as React.CSSProperties} />
              <s style={{ "--i": 9, "--h": "61%" } as React.CSSProperties} />
              <s style={{ "--i": 10, "--h": "68%" } as React.CSSProperties} />
              <s style={{ "--i": 11, "--h": "74%" } as React.CSSProperties} />
              <s style={{ "--i": 12, "--h": "82%" } as React.CSSProperties} />
              <s style={{ "--i": 13, "--h": "100%" } as React.CSSProperties} />
            </div>
            <b data-to={847307} data-pre="$">
              $847,307
            </b>
          </div>

          <div className="g2">
            <span>Ad spend vs cash collected</span>
            <div className="bars">
              <div>
                Ad spend
                <i>
                  <s style={{ "--w": "30.1%" } as React.CSSProperties} />
                </i>
                <em data-to={255130} data-pre="$">$255,130</em>
              </div>
              <div>
                Collected
                <i>
                  <s style={{ "--w": "100%" } as React.CSSProperties} />
                </i>
                <em data-to={847307} data-pre="$">$847,307</em>
              </div>
            </div>
          </div>

          <div className="g3">
            <span>Verified ROAS</span>
            <b>
              <em
                style={{ fontStyle: "normal" }}
                data-to={3.32}
                data-dec={2}
              >
                3.32
              </em>
              x
            </b>
          </div>

          <div className="g4">
            <span>Niche</span>
            <b>Coaching &amp; info-product backend</b>
          </div>

          <div className="g5">
            <div>
              <span>LTO sales through the front door</span>
              <b data-to={13630}>13,630</b>
            </div>
            <p>
              buyers feeding an endless qualified pipeline for high-ticket
              ascension programs
            </p>
          </div>
        </div>

        <div className="k2ba">
          <div className="bf rv">
            <span className="lbl">The problem, before Funnels That Print&trade;</span>
            <h2>High-ticket hype, no profitable front end.</h2>
            <p>
              The client was stuck in &quot;high-ticket hype&quot; without a
              profitable front end to self-liquidate advertising costs. The funnel
              could not sell the low-ticket offer consistently, burning ad spend
              with zero compounding momentum.
            </p>
          </div>
          <div className="af rv">
            <span className="lbl">What we did</span>
            <h2>A front door that pays for itself.</h2>
            <ul>
              <li>Rebuilt the offer architecture and sales flow from the ground up.</li>
              <li>Fixed missing tracking pixels, CAPI and lead leakage.</li>
              <li>Turned $255,130 in ad spend into $847,307 collected cash at 3.32x ROAS.</li>
              <li>
                Generated 13,630 buyers through the front door, an endless
                qualified pipeline for high-ticket ascension programs.
              </li>
            </ul>
          </div>
        </div>

        <section className="sx-sec lt-more" aria-labelledby="lt-process-h">
          <h2 id="lt-process-h">How we build a low ticket funnel</h2>
          <div className="seo-prose">
            <p>Every low ticket funnel we build has the same five parts, built in your own accounts in 5 to 10 business days.</p>
            <ol>
              <li><strong>Offer and price.</strong> A $7 to $97 product that buyers of your higher-priced offer would want first. Here it was a $27 product.</li>
              <li><strong>Sales page and checkout.</strong> One page that sells the offer and a checkout that loads fast on mobile.</li>
              <li><strong>Order bump and one-click upsell.</strong> These lift average order value above cost per buyer. This funnel added a $17 bump and reached a $68.40 average order value.</li>
              <li><strong>Buyer follow-up.</strong> Email and SMS sequences that move buyers to the backend offer, where most of the $847,307 was collected.</li>
              <li><strong>Purchase tracking.</strong> Meta pixel and <a href="/compare/meta-pixel-vs-conversions-api">Conversions API</a> events with order values, so ads optimize for buyers, not clicks.</li>
            </ol>
            <h2>Low ticket funnel pricing</h2>
            <p>Builds are a one-time fee with no revenue share. Ad spend and software plans are paid by you directly to each platform.</p>
            <div className="table-wrap"><table>
              <thead><tr><th>Package</th><th>Price</th><th>What is included</th></tr></thead>
              <tbody>
                <tr><td>Design only</td><td>$999 one-time</td><td>Funnel design for desktop and mobile, ready for your developer.</td></tr>
                <tr><td>Design, copy and build</td><td>$1,499 one-time</td><td>Copy, the full ClickFunnels or GoHighLevel build, order bumps and upsells, and 14 days of QA.</td></tr>
                <tr><td>Complete suite</td><td>$1,999 one-time</td><td>Everything above plus CRM, email and SMS follow-up, tracking and 30 days of support.</td></tr>
              </tbody>
            </table></div>
            <p>Full details are on the <Link href="/pricing">pricing page</Link>.</p>
            <h2>Results from our low ticket funnels</h2>
            <div className="table-wrap"><table>
              <thead><tr><th>Case study</th><th>Result</th></tr></thead>
              <tbody>
                <tr><td>Coaching backend (this page)</td><td>$847,307 collected on $255,130 ad spend, 3.32x ROAS, 13,630 front-end buyers</td></tr>
                <tr><td><Link href="/case-studies/low-ticket-funnel-1566-memberships-sold">Membership offer</Link></td><td>1,566 memberships sold</td></tr>
                <tr><td><Link href="/case-studies/low-ticket-funnel-58k-revenue-on-23k-ad-spend">Low ticket info product</Link></td><td>$58K revenue on $23K ad spend</td></tr>
                <tr><td><Link href="/case-studies/low-ticket-funnel-20k-revenue-on-20k-ad-spend">Self-liquidating front end</Link></td><td>$20K revenue on $20K ad spend</td></tr>
              </tbody>
            </table></div>
            <p>See every result in our <Link href="/case-studies/low-ticket-funnels">low ticket funnel case studies</Link>, learn the method in the <Link href="/blog/low-ticket-funnel-guide">low ticket funnel guide</Link>, or read the <Link href="/blog/low-ticket-self-liquidating-offer-funnel-847k-breakdown">full $847K funnel breakdown</Link>.</p>
          </div>
        </section>

        <div className="kcta rv" style={{ background: "#141414" }}>
          <h2>
            Make your front end <span style={{ color: "var(--lime)" }}>pay for itself.</span>
          </h2>
          <div className="kcta-btns">
            <Link className="btn" href="/book-a-call">
              Book a strategy call <i>&#8599;</i>
            </Link>
            <WhatsAppCta path={"/scalelowticket"} topic={""} />
          </div>
        </div>

        <Link className="knext rv" href="/milliondollarcasestudy">
          <div>
            <span>Previous case study</span>
            <b>$1.52M High-ticket scaling in 19 months</b>
          </div>
          <i>&#8599;</i>
        </Link>
      </section>
    </div>
    <PageFaq faqs={PAGE_FAQS["scalelowticket"]} path="/scalelowticket" eyebrow="About the $847K build" />
    <JournalPreview
      id="journal"
      eyebrow="How this stack works"
      title={<>The playbooks behind the <span className="it">$847K</span>.</>}
      lead="The self-liquidating offer economics, tracking and follow-up frameworks used on this build."
      slugs={[
        "low-ticket-self-liquidating-offer-funnel-847k-breakdown",
        "membership-funnel",
        "how-to-increase-funnel-conversion-rate",
        "speed-to-lead-automation-gohighlevel-60-second-follow-up",
      ]}
    />
    <RealClientResults />
    <VideoTestimonials />
    <RoboSection />
  </>
  );
}
