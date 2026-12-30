"use client";

import React, { useRef, useState } from 'react';
import { Check } from 'lucide-react';

const services = [
  {
    label: 'Web & SaaS', name: 'Web & SaaS development',
    image: 'forma', src: '/studio/forma.webp',
    alt: 'Forma concept: a financial dashboard on a laptop',
    intro: 'From a marketing site that explains your offer to a subscription app with payments and team accounts.',
    description: 'For a dashboard like Forma, the first release could let a customer sign in, connect one source of data, and see their cash flow. Team roles and advanced reports can follow once people use it.',
    list: ['Product design and prototyping', 'Account access, billing, and dashboards', 'Backend APIs and integrations'],
  },
  {
    label: 'Mobile apps', name: 'Mobile app development',
    image: 'ridge', src: '/studio/ridge.webp',
    alt: 'Ridge concept: a mobile hiking guide with a route and elevation profile',
    intro: 'iOS and Android apps designed around what your customers need to do on the move.',
    description: 'For a trail guide like Ridge, the key question is whether someone can find a hike and follow it outdoors. The first version can cover route details and navigation before adding social features.',
    list: ['Mobile interaction design', 'iOS and Android development', 'Device testing and backend services'],
  },
  {
    label: 'AI tools', name: 'AI products & automation',
    image: 'sona', src: '/studio/sona.webp',
    alt: 'Sona concept: a live transcription interface on a tablet',
    intro: 'AI tools that answer questions, process documents, or handle repetitive tasks inside your existing software.',
    description: 'For a product like Sona, the first workflow could turn a meeting into a transcript and a list of actions. Users can review the output before anything is shared with their team.',
    list: ['AI assistants and document search', 'Model and API integrations', 'Workflow automation and human review'],
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  function switchTab(event, index) {
    const count = services.length;
    const next = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      Home: 0, End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next].focus({ preventScroll: true });
  }

  return (
    <section id="services" className="hc-container hc-section" aria-labelledby="hc-services-title">
      <div className="hc-services-head">
        <h2 id="hc-services-title">What we build</h2>
        <div role="tablist" aria-label="Services" className="hc-tabs">
          {services.map((item, index) => (
            <button type="button" key={item.image} id={'hc-tab-' + item.image}
              role="tab" aria-selected={active === index} tabIndex={active === index ? 0 : -1}
              aria-controls={'hc-panel-' + item.image}
              ref={button => { tabs.current[index] = button; }}
              onClick={() => setActive(index)} onKeyDown={event => switchTab(event, index)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="hc-showcase">
        {services.map((item, index) => (
          <div className="hc-service-panel" role="tabpanel" key={item.image}
            aria-labelledby={'hc-tab-' + item.image} id={'hc-panel-' + item.image}
            tabIndex={0} hidden={active !== index}>
            <div className="hc-service-photo">
              <img src={item.src} alt={item.alt} loading="lazy" width="1448" height="1086" />
            </div>
            <div className="hc-service-copy">
              <h3>{item.name}</h3>
              <p>{item.intro}</p>
              <ul>{item.list.map(feature => (
                <li key={feature}><Check size={19} strokeWidth={2} aria-hidden="true"/>{feature}</li>
              ))}</ul>
              <details>
                <summary>{item.image.charAt(0).toUpperCase() + item.image.slice(1)} concept</summary>
                <p>{item.description}</p>
              </details>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
