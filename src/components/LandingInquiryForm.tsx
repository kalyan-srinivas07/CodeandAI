"use client";

import { FormEvent, useState } from "react";
import { SITE_EMAIL, SITE_URL } from "@/lib/site";

const MAIL_TO = SITE_EMAIL;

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
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "—"}`,
      `Subject: ${subject}`,
      "",
      message,
    ].join("\n");

    const thankYouUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/thank-you`
        : `${SITE_URL}/thank-you`;

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${MAIL_TO}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          message,
          _subject: subject,
          _template: "table",
          _captcha: "false",
          _next: thankYouUrl,
        }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        success?: string | boolean;
        message?: string;
      };

      const needsActivation =
        typeof result.message === "string" &&
        result.message.toLowerCase().includes("activation");

      if (needsActivation) {
        window.location.href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
        throw new Error(
          "One-time setup: open Gmail (Inbox + Spam), find FormSubmit “Activate Form”, click it, then submit again."
        );
      }

      const ok = result.success === true || result.success === "true";
      if (!response.ok || !ok) {
        window.location.href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
        throw new Error(
          (result.message || "Could not deliver right now.") +
            " A backup email draft was opened — press Send."
        );
      }

      form.reset();
      window.location.assign("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message.");
      setSending(false);
    }
  }

  return (
    <form className="landing-form wpforms-like" onSubmit={handleSubmit} noValidate={false}>
      <div className="wpforms-field">
        <label htmlFor="landing-name">
          Name <span className="wpforms-required">*</span>
        </label>
        <input id="landing-name" name="name" required autoComplete="name" placeholder="Your name" />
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
          autoComplete="email"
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
          autoComplete="tel"
          placeholder="+91 8328670576"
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
