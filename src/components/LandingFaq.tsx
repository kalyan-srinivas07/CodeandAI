"use client";

import { landingFaqs } from "@/data/landing-faqs";
import { useConsultation } from "@/components/ConsultationProvider";

export default function LandingFaq() {
  const { openConsultation } = useConsultation();

  return (
    <div className="landing-faq-split">
      <div className="landing-faq-intro">
        <h2 id="faq-heading">Frequently asked questions</h2>
        <p className="landing-faq-lead">
          Clear answers to the questions teams ask before they start — cost, timelines,
          platforms, and how we work. If you need something more specific, open a quick
          consultation and we&apos;ll respond with next steps.
        </p>
        <button type="button" className="landing-faq-consult" onClick={openConsultation}>
          Consultation
        </button>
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
