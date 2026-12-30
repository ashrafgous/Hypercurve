import React from "react";
import {
  Check,
  CalendarCheck,
  PanelsTopLeft,
  Layers3,
  Rocket,
} from "lucide-react";
import { bookingUrl } from "./config";

export const plans = [
  {
    name: "Custom Builds",
    price: "$500",
    qualifier: "From",
    icon: PanelsTopLeft,
    fit: "For a website, landing page, or a feature in an existing product.",
    features: [
      "Marketing websites and landing pages",
      "Pixel-perfect frontend development",
      "Custom backend features and APIs",
      "AI chatbot and automation integration",
      "Performance and SEO optimization",
      "Third-party integrations",
    ],
    cta: "Reserve a slot",
  },
  {
    name: "Product Launch",
    price: "$1,997",
    qualifier: "One-time",
    icon: Rocket,
    fit: "For founders ready to launch the first version of a product.",
    features: [
      "Build and deploy in 21 days for an agreed scope",
      "Product strategy workshop",
      "UI and UX design",
      "Full-stack development",
      "AI and third-party integrations",
      "15 days of post-launch support",
    ],
    primary: true,
    cta: "Kick off your MVP",
  },
  {
    name: "Full Product Development",
    price: "$4,997",
    qualifier: "From",
    icon: Layers3,
    fit: "For teams building a larger web, mobile, or SaaS product.",
    features: [
      "Web and mobile development",
      "Scalable SaaS architecture",
      "Advanced AI integrations",
      "Authentication and payment systems",
      "Performance and security optimization",
      "30 days of post-launch support",
    ],
    cta: "Start full build",
  },
];

export default function Pricing() {
  return (
    <section
      className="hc-container hc-section hc-pricing"
      id="pricing"
      aria-labelledby="hc-price-title"
    >
      <div className="hc-center-title">
        <h2 id="hc-price-title">Project pricing</h2>
        <p>
          Choose a focused build, a 21-day MVP sprint, or a full product. All
          prices are in USD.
        </p>
      </div>
      <div className="hc-plans">
        {plans.map(
          ({
            name,
            price,
            qualifier,
            icon: Icon,
            fit,
            features,
            primary,
            cta,
          }) => (
            <article
              key={name}
              className={"hc-plan" + (primary ? " hc-focus-plan" : "")}
            >
              <div className="hc-plan-top">
                <Icon size={28} strokeWidth={1.65} aria-hidden="true" />
                {primary && <span>Recommended</span>}
              </div>
              <h3>{name}</h3>
              <p className="hc-fit">{fit}</p>
              <p className="hc-price">
                <span>{qualifier}</span> <strong>{price}</strong>
              </p>
              <ul>
                {features.map((feature) => (
                  <li key={feature}>
                    <Check size={18} strokeWidth={2.1} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={bookingUrl}
                data-package={name}
                className={
                  "hc-button " + (primary ? "hc-orange" : "hc-outline")
                }
              >
                {cta}
              </a>
            </article>
          ),
        )}
      </div>
      <div className="hc-help">
        <CalendarCheck size={21} aria-hidden="true" />
        <p>
          Not sure which plan fits?{" "}
          <a href={bookingUrl}>Book a free consultation</a> to discuss scope and
          budget.
        </p>
      </div>
    </section>
  );
}
