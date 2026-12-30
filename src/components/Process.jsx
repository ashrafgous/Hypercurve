import React from 'react';
import { ScanLine, PenTool, CodeXml, Rocket } from 'lucide-react';

const phases = [
  {
    icon: ScanLine, time: 'Days 1–3', name: 'Choose the scope',
    text: 'We map the first task a customer needs to finish. Together we agree on the features, integrations, and launch criteria.',
  },
  {
    icon: PenTool, time: 'Days 4–7', name: 'Test the design',
    text: 'Click through the core screens before we build. You can spot a missing step or simplify a flow while changes are still quick.',
  },
  {
    icon: CodeXml, time: 'Days 8–18', name: 'Build the product',
    text: 'We connect the interface, APIs, and database. You try the working product at milestone reviews and see what’s left to finish.',
  },
  {
    icon: Rocket, time: 'Days 19–21', name: 'Launch and support',
    text: 'We test key workflows, deploy the release, and check it in production. Your sprint includes 15 more days of launch support.',
  },
];

export default function Process() {
  return (
    <section className="hc-process" id="process" aria-labelledby="hc-steps-title">
      <div className="hc-container hc-section">
        <div className="hc-title-line">
          <h2 id="hc-steps-title">Inside the 21‑day sprint</h2>
          <p>Here’s a sample Product Launch schedule. We confirm your scope and delivery date before the sprint begins.</p>
        </div>
        <ol className="hc-timeline">
          {phases.map(({ icon: Icon, time, name, text }) => (
            <li key={time}>
              <div className="hc-milestone"><Icon aria-hidden="true" size={22} strokeWidth={1.7} /></div>
              <div>
                <p className="hc-when">{time}</p>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
