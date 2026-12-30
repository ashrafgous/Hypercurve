import React from 'react';
import { Scan, MonitorPlay, LifeBuoy } from 'lucide-react';

const reasons = [
  {
    icon: Scan, title: 'Know what your budget covers',
    copy: 'Before the sprint, we agree on the first customer journey, what it costs to build, and which features can wait.',
  },
  {
    icon: MonitorPlay, title: 'Try your product as we build it',
    copy: 'Click through the prototype and test working features at each milestone. You can flag a missing step while there’s still time to fix it.',
  },
  {
    icon: LifeBuoy, title: 'Get help after launch',
    copy: 'If a customer hits a problem, you can come straight back to us. Product Launch includes 15 days of support and Full Product Development includes 30 days.',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="hc-why hc-container hc-section" aria-labelledby="hc-why-title">
      <div className="hc-why-title">
        <h2 id="hc-why-title">Why choose us?</h2>
        <a className="hc-button hc-outline" href="#pricing">Compare packages</a>
      </div>
      <ul className="hc-reasons">
        {reasons.map(({icon: Icon, title, copy}) => (
          <li key={title}>
            <Icon size={29} strokeWidth={1.6} aria-hidden="true" />
            <div><h3>{title}</h3><p>{copy}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
