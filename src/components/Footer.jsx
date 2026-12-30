import React from 'react';
import { CalendarDays } from 'lucide-react';
import { bookingUrl, navLinks } from './config';

export default function Footer() {
  return (
    <>
      <section className="hc-closing" aria-labelledby="hc-discovery-heading">
        <img className="hc-launch-art" src="/studio/launch.webp" alt="" width="1838" height="856" loading="lazy" decoding="async" />
        <div className="hc-container">
          <h2 id="hc-discovery-heading">What should you build first?</h2>
          <p>Bring your app idea. We’ll help you choose the features your first users need and estimate the cost and timeline for launch.</p>
          <a className="hc-button hc-black" href={bookingUrl}>
            <CalendarDays size={19} aria-hidden="true" />Book a free strategy call
          </a>
          <small>15–20 minutes · No pitch deck needed</small>
        </div>
      </section>
      <footer className="hc-footer">
        <div className="hc-container hc-bottom">
          <a href="#top" className="hc-brand" aria-label="Hypercurve home">
            <img src="/identity/wordmark.svg" alt="Hypercurve" width="475" height="78" />
          </a>
          <nav aria-label="Footer">
            {navLinks.map(({label, href}) => <a key={label} href={href}>{label}</a>)}
          </nav>
          <span>© {new Date().getFullYear()} Hypercurve</span>
        </div>
      </footer>
    </>
  );
}
