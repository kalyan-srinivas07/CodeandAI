"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const LandingInquiryForm = dynamic(() => import("@/components/LandingInquiryForm"), {
  ssr: false,
  loading: () => <FormPlaceholder />,
});

function FormPlaceholder() {
  return (
    <div className="landing-form wpforms-like" aria-busy="true">
      <div className="wpforms-field">
        <label>
          Name <span className="wpforms-required">*</span>
        </label>
        <input disabled placeholder="Your name" />
      </div>
      <div className="wpforms-field">
        <label>
          Email <span className="wpforms-required">*</span>
        </label>
        <input disabled placeholder="you@company.com" />
      </div>
      <div className="wpforms-field">
        <label>
          Phone <span className="wpforms-required">*</span>
        </label>
        <input disabled placeholder="+91 8328670576" />
      </div>
      <div className="wpforms-field">
        <label>
          Subject <span className="wpforms-required">*</span>
        </label>
        <input disabled placeholder="App idea, consultation, or project inquiry" />
      </div>
      <div className="wpforms-field">
        <label>
          Message <span className="wpforms-required">*</span>
        </label>
        <textarea disabled rows={5} placeholder="Tell us about your app idea, goals, and timeline" />
      </div>
      <button type="button" className="wpforms-submit" disabled>
        Loading form…
      </button>
    </div>
  );
}

export default function LandingInquiryFormLazy() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || ready) return;

    let cancelled = false;
    const activate = () => {
      if (!cancelled) setReady(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          activate();
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" },
    );

    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [ready]);

  return <div ref={ref}>{ready ? <LandingInquiryForm /> : <FormPlaceholder />}</div>;
}
