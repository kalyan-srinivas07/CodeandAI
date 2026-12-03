"use client";

import { FormEvent, useState } from "react";
import { SITE_PHONE_DISPLAY } from "@/lib/site";
import { submitInquiry } from "@/lib/submitInquiry";
import { trackLeadSuccess } from "@/lib/track-lead";

export default function LandingInquiryForm() {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSending(true);

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const subject = String(data.get("subject") || "").trim() || "Website inquiry";
    const message = String(data.get("message") || "").trim();

    try {
      const result = await submitInquiry(subject, {
        name,
        email,
        phone,
        subject,
        message,
      });

      if (!result.ok) {
        throw new Error(result.error);
      }

      trackLeadSuccess("popup");

      form.reset();
      // Full load so GTM's page-view trigger on /thank-you can fire.
      window.location.assign("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message.");
      setSending(false);
    }
  }

  return (
    <form
      className="landing-form wpforms-like"
      onSubmit={handleSubmit}
      noValidate={false}
      autoComplete="off"
    >
      <div className="wpforms-field">
        <label htmlFor="landing-name">
          Name <span className="wpforms-required">*</span>
        </label>
        <input
          id="landing-name"
          name="name"
          required
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          data-1p-ignore="true"
          data-lpignore="true"
          readOnly
          onFocus={(e) => e.currentTarget.removeAttribute("readOnly")}
          placeholder="Your name"
        />
      </div>

      <div className="wpforms-field">
        <label htmlFor="landing-email">
          Email <span className="wpforms-required">*</span>
        </label>
        <input
          id="landing-email"
          name="email"
          type="email"
          required
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          data-1p-ignore="true"
          data-lpignore="true"
          readOnly
          onFocus={(e) => e.currentTarget.removeAttribute("readOnly")}
          placeholder="you@company.com"
        />
      </div>

      <div className="wpforms-field">
        <label htmlFor="landing-phone">
          Phone <span className="wpforms-required">*</span>
        </label>
        <input
          id="landing-phone"
          name="phone"
          type="tel"
          required
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          data-1p-ignore="true"
          data-lpignore="true"
          readOnly
          onFocus={(e) => e.currentTarget.removeAttribute("readOnly")}
          placeholder={SITE_PHONE_DISPLAY}
        />
      </div>

      <div className="wpforms-field">
        <label htmlFor="landing-subject">
          Subject <span className="wpforms-required">*</span>
        </label>
        <input
          id="landing-subject"
          name="subject"
          required
          autoComplete="off"
          data-1p-ignore="true"
          data-lpignore="true"
          readOnly
          onFocus={(e) => e.currentTarget.removeAttribute("readOnly")}
          placeholder="App idea, consultation, or project inquiry"
        />
      </div>

      <div className="wpforms-field">
        <label htmlFor="landing-message">
          Message <span className="wpforms-required">*</span>
        </label>
        <textarea
          id="landing-message"
          name="message"
          required
          rows={5}
          autoComplete="off"
          data-1p-ignore="true"
          data-lpignore="true"
          placeholder="Tell us about your app idea, goals, and timeline"
        />
      </div>

      {error ? (
        <p className="landing-form-error" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" className="wpforms-submit" disabled={sending}>
        {sending ? "Sending…" : "Submit"}
      </button>
    </form>
  );
}
