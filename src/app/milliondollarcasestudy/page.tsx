"use client";

import WhatsAppCta from "@/components/WhatsAppCta";
import { useState } from "react";
import Link from "next/link";
import RoboSection from "@/components/RoboSection";
import JournalPreview from "@/components/JournalPreview";
import PageFaq from "@/components/PageFaq";
import { PAGE_FAQS } from "@/data/pageFaqs";
import RealClientResults from "@/components/RealClientResults";
import VideoTestimonials from "@/components/VideoTestimonials";

export default function Case1MPage() {
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <div className="box">
      <section className="kc">
        <Link className="kback in" href="/">
          &larr; Back to home
        </Link>

        <div className="k1h rv">
          <span className="tag">
            Case study 01 &middot; High-ticket scaling &amp; consulting
          </span>
          <div className="big">
            <span data-to={1.52} data-dec={2} data-pre="$" data-suf="M">
              $1.52M
            </span>
          </div>
          <h1>
            From inconsistent cold traffic to $1.52M in 19 months, on a turnkey
            Funnels That Print&trade; acquisition stack.
          </h1>
          <p className="k1lead">
            This high-ticket funnel case study shows how a consulting offer went from inconsistent cold traffic to $1,520,000 collected in 19 months. We built a VSL and application funnel with qualification filters, email and SMS follow-up and Meta Conversions API tracking. Show-up rose from 62% to 88.4% and cost per booked call fell from $280 to $112.
          </p>
          <div className="hb">
            <Link className="btn o" href="/contact">
              Build my funnel <i>&#8599;</i>
            </Link>
            <WhatsAppCta path="/milliondollarcasestudy" />
            <a className="btn w" href="#k1m">
              See the numbers
            </a>
          </div>
        </div>

        <div className="vid k1v rv">
          {!playing ? (
            <div
              className="po"
              role="button"
              tabIndex={0}
              onClick={() => setPlaying(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setPlaying(true);
              }}
              aria-label="Play case study video"
            >
              <img
                src="https://i.ytimg.com/vi/X-L8GQjHOYA/maxresdefault.jpg"
                alt="Case study breakdown video preview"
                loading="lazy"
              />
              <span className="pb">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="vl">Watch the breakdown</span>
            </div>
          ) : (
            <iframe
              src="https://www.youtube-nocookie.com/embed/X-L8GQjHOYA?autoplay=1&rel=0&modestbranding=1"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              title="Case study video"
            />
          )}
        </div>

        <div className="k2g rv" id="k1m">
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
            <b data-to={1520000} data-pre="$">
              $1,520,000
            </b>
          </div>

          <div className="g2">
            <span>Scaling timeline &amp; cash collected</span>
            <div className="bars">
              <div>
                Timeline
                <i>
                  <s style={{ "--w": "38%" } as React.CSSProperties} />
                </i>
                <em data-to={19} data-suf=" months">19 months</em>
              </div>
              <div>
                Collected
                <i>
                  <s style={{ "--w": "100%" } as React.CSSProperties} />
                </i>
                <em data-to={1520000} data-pre="$">
                  $1,520,000
                </em>
              </div>
            </div>
          </div>

          <div className="g3">
            <span>Scaling timeline</span>
            <b>
              <em
                style={{ fontStyle: "normal" }}
                data-to={19}
              >
                19
              </em>{" "}
              months
            </b>
          </div>

          <div className="g4">
            <span>Niche</span>
            <b>High-ticket scaling &amp; consulting</b>
          </div>

          <div className="g5">
            <div>
              <span>System architecture</span>
              <b>Turnkey Funnels That Print&trade; acquisition stack</b>
            </div>
            <p>
              VSL acquisition funnel, attribution pipelines, Meta CAPI &amp; dynamic
              qualification filtering high-ticket appointments
            </p>
          </div>
        </div>

        <div className="k1b">
          <div className="prob rv">
            <span className="lbl">The problem, before Funnels That Print&trade;</span>
            <h2>A strong offer leaking on cold traffic.</h2>
            <p>
              The client had a strong offer but suffered from inconsistent
              conversions on cold traffic, attribution leaks, and manual follow-up
              that let qualified leads slip away.
            </p>
            <div className="x">
              <span>Inconsistent cold-traffic conversions</span>
              <span>Attribution leaks</span>
              <span>Manual follow-up losing qualified leads</span>
            </div>
          </div>

          <div className="rv">
            <span className="lbl">The solution, what we did</span>
            <h2>An institutional-grade acquisition system.</h2>
            <ol className="tl">
              <li>
                <b>VSL and acquisition funnel</b>
                <p>
                  Engineered an institutional-grade VSL and acquisition funnel
                  architecture.
                </p>
              </li>
              <li>
                <b>Attribution and CAPI</b>
                <p>
                  Built full-stack attribution pipelines and Meta Conversion API
                  (CAPI) tracking.
                </p>
              </li>
              <li>
                <b>Multi-touch follow-up</b>
                <p>
                  Integrated automated multi-touch follow-up systems across email
                  and SMS.
                </p>
              </li>
              <li>
                <b>Qualification filters</b>
                <p>
                  Added dynamic qualification filters to screen and prep high-ticket
                  appointments before calls.
                </p>
              </li>
              <li className="win">
                <b>$1,520,000 in 19 months</b>
                <p>Scaled the business to $1.52M over 19 months on autopilot.</p>
              </li>
            </ol>
          </div>
        </div>

        <section className="sx-sec lt-more" aria-labelledby="ht-res-h">
          <h2 id="ht-res-h">High-ticket funnel results at a glance</h2>
          <div className="seo-prose">
            <div className="table-wrap"><table>
              <thead><tr><th>Metric</th><th>Before</th><th>After</th></tr></thead>
              <tbody>
                <tr><td>Show-up rate on booked calls</td><td>62%</td><td>88.4%</td></tr>
                <tr><td>Cost per booked call</td><td>$280</td><td>$112</td></tr>
                <tr><td>Revenue collected</td><td>Inconsistent from cold traffic</td><td>$1,520,000 over 19 months</td></tr>
              </tbody>
            </table></div>
            <p>The build matches our complete suite: funnel, CRM, follow-up automation and tracking for a one-time fee. See the <Link href="/pricing">pricing page</Link> or how we build <Link href="/vsl-funnels">VSL funnels</Link>.</p>
            <h2>More high-ticket and webinar results</h2>
            <div className="table-wrap"><table>
              <thead><tr><th>Case study</th><th>Result</th></tr></thead>
              <tbody>
                <tr><td><Link href="/case-studies/webinar-115k-revenue-on-15k-ad-spend">Webinar funnel</Link></td><td>$115K revenue on $15K ad spend</td></tr>
                <tr><td><Link href="/case-studies/coaching-116k-revenue-on-2214-ad-spend">Coaching funnel</Link></td><td>$116K revenue on $2,214 ad spend</td></tr>
                <tr><td><Link href="/case-studies/webinar-65k-revenue-on-2184-ad-spend">Webinar funnel</Link></td><td>$65K revenue on $2,184 ad spend</td></tr>
              </tbody>
            </table></div>
            <p>Browse every <Link href="/case-studies/coaching-consulting-funnels">coaching and consulting funnel case study</Link> or read <Link href="/blog/how-to-build-a-high-ticket-funnel">how to build a high-ticket funnel</Link>.</p>
          </div>
        </section>

        <div className="kcta rv">
          <h2>Want the same stack behind your offer?</h2>
          <div className="kcta-btns">
            <Link className="btn" href="/book-a-call">
              Book a strategy call <i>&#8599;</i>
            </Link>
            <WhatsAppCta path={"/milliondollarcasestudy"} topic={""} />
          </div>
        </div>

        <Link className="knext rv" href="/scalelowticket">
          <div>
            <span>Next case study</span>
            <b>$847K Coaching LTO at 3.32x ROAS</b>
          </div>
          <i>&#8599;</i>
        </Link>
      </section>
    </div>
    <PageFaq faqs={PAGE_FAQS["milliondollarcasestudy"]} path="/milliondollarcasestudy" eyebrow="About the $1.52M build" />
    <JournalPreview
      id="journal"
      eyebrow="How this stack works"
      title={<>The playbooks behind the <span className="it">$1.52M</span>.</>}
      lead="The AI qualification, speed-to-lead and tracking frameworks used on this build, written up step by step."
      slugs={[
        "ai-sales-funnels-voice-lead-qualification-2026",
        "high-ticket-vsl-vs-interactive-quiz-funnel-2026",
        "reduce-sales-call-no-show-rate-reminder-automation",
      ]}
    />
    <RealClientResults />
    <VideoTestimonials />
    <RoboSection />
  </>
  );
}
