"use client";

import GetFreeAppButton from "@/components/GetFreeAppButton";
import { landingFaqs } from "@/data/landing-faqs";

export default function LandingFaq() {
  return (
    <div className="landing-faq-split">
      <div className="landing-faq-intro">
        <h2 id="faq-heading">Mobile app development FAQs</h2>
        <p className="landing-faq-lead">
          Clear answers on cost, timelines, platforms, and how we work. Need something more
          specific? Open a quick consultation and we&apos;ll share next steps.
        </p>
        <GetFreeAppButton className="landing-faq-consult" />
      </div>

      <div className="landing-faq">
        {landingFaqs.map((item, index) => (
          <details key={item.q} className="landing-faq-item" open={index === 0}>
            <summary className="landing-faq-trigger">
              <span>{item.q}</span>
              <span className="landing-faq-icon" aria-hidden="true" />
            </summary>
            <p className="landing-faq-answer">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
