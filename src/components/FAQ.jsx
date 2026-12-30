"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { bookingUrl } from "./config";

const questions = [
  [
    "What fits into a 21-day MVP?",
    "A focused first release with one main user journey. For example, customers could sign up, upload a document, and get a summary. We review integrations, dependencies, and the feature list before confirming that your project fits the sprint.",
  ],
  [
    "How do I choose between the three packages?",
    "Choose Custom Builds for a site or an individual feature. Product Launch is for a first version with a clear scope. Choose Full Product Development for a broader platform with multiple user roles, mobile apps, or a more complex backend.",
  ],
  [
    "Are the prices fixed?",
    "Product Launch is a one-time $1,997 for the scope we agree on. The other packages start at the listed amounts. Features, integrations, and the platforms you need determine the final quote.",
  ],
  [
    "Can you work on a product I’ve already launched?",
    "Yes. We can add a feature, improve a user flow, connect a third-party service, or integrate an AI tool. Bring the current product and the issue you want to solve to the call.",
  ],
  [
    "What happens after launch?",
    "Product Launch includes 15 days of support after deployment. Full Product Development includes 30 days. We agree on what support covers before work starts and can discuss additional features separately.",
  ],
  [
    "What should I bring to the discovery call?",
    "Bring the problem you want to solve, who you’re building for, and any deadline or budget you have in mind. An idea is enough. If you have a prototype or an existing product, we can review that too.",
  ],
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="hc-faq" id="faq" aria-labelledby="hc-faq-title">
      <div className="hc-container hc-section hc-faq-grid">
        <div>
          <h2 id="hc-faq-title">
            Frequently asked
            <br /> questions
          </h2>
          <p>Something else on your mind?</p>
          <a className="hc-text-link" href={bookingUrl}>
            Ask us on a free call
          </a>
        </div>
        <div className="hc-questions">
          {questions.map(([question, answer], index) => {
            const active = open === index;
            const id = "hc-answer-" + index;
            return (
              <div key={question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={active}
                    aria-controls={id}
                    onClick={() => setOpen(active ? null : index)}
                  >
                    {question}
                    {active ? (
                      <Minus size={22} aria-hidden="true" />
                    ) : (
                      <Plus size={22} aria-hidden="true" />
                    )}
                  </button>
                </h3>
                <p id={id} hidden={!active}>
                  {answer}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
