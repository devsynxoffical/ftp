"use client";

import { LOGOS } from "@/data/siteContent";

/** Intrinsic widths at 64px height, so the browser reserves space before the image loads. */
const LOGO_WIDTHS: Record<string, number> = {"logo-01.webp": 94, "logo-02.webp": 64, "logo-04.webp": 83, "logo-05.webp": 113, "logo-06.webp": 43, "logo-07.webp": 62, "logo-08.webp": 95, "logo-10.webp": 114, "logo-11.webp": 126, "logo-12.webp": 155, "logo-13.webp": 260, "logo-15.webp": 84, "logo-16.webp": 245, "logo-17.webp": 64, "logo-18.webp": 260, "logo-19.webp": 158, "logo-20.webp": 76, "logo-21.webp": 74, "logo-22.webp": 230};

export default function LogoTicker() {
  const doubleLogos = LOGOS.concat(LOGOS);

  return (
    <div className="stack" aria-label="Partner and Technology Logos">
      <span className="lbl">
        Trusted by teams who sell through conversation
      </span>
      <div className="mq">
        <div className="row" id="stack" aria-hidden="true">
          {doubleLogos.map((logo, index) => (
            <img
              key={`${logo}-${index}`}
              src={`/img/logos/${logo}`}
              alt=""
              width={LOGO_WIDTHS[logo]}
              height={64}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
