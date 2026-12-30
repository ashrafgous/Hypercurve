import React from "react";
import { CalendarDays } from "lucide-react";
import { bookingUrl } from "./config";

export default function Hero() {
  return (
    <section className="hc-hero" aria-labelledby="hc-headline">
      <div className="hc-scene" aria-hidden="true">
        <img
          src="/studio/software.webp"
          alt=""
          width="1920"
          height="819"
          fetchPriority="high"
        />
      </div>
      <div className="hc-hero-content">
        <h1 id="hc-headline">
          Launch your MVP <br />
          in <span className="hc-underline">21 days.</span>
        </h1>
        <p>
          For $4,997, we design and build your web or mobile app with an agreed
          scope and 15 days of post-launch support.
        </p>
        <div className="hc-hero-actions">
          <a className="hc-button hc-black" href={bookingUrl}>
            <CalendarDays aria-hidden="true" size={19} />
            Book a free call
          </a>
          <a className="hc-button hc-glass" href="#pricing">
            View pricing
          </a>
        </div>
      </div>
    </section>
  );
}
