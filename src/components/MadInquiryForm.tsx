"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { SITE_EMAIL } from "@/lib/site";

const projectTypes = [
  "Dental Care App",
  "Law Company / Advocate App",
  "Healthcare App",
  "Retail / Ecommerce App",
  "Startup / MVP App",
  "Education / EdTech App",
  "Real Estate App",
  "Logistics / Field App",
  "Internal Business App",
  "Android App",
  "iOS App",
  "Cross-Platform App",
  "UI/UX Design",
  "Other",
] as const;

const budgets = ["₹1L – ₹3L", "₹3L – ₹5L", "₹5L – ₹10L", "₹10L+"] as const;

const MAIL_TO = SITE_EMAIL;

export default function MadInquiryForm() {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSending(true);

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const company = String(data.get("company") || "").trim() || "—";
    const subject = "Mobile app development inquiry";
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Company: ${company}`,
      `Project type: ${projectType || "—"}`,
      `Budget: ${budget || "—"}`,
    ].join("\n");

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
          company,
          projectType: projectType || "Not selected",
          budget: budget || "Not selected",
          _subject: subject,
          _template: "table",
          _captcha: "false",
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
      setProjectType("");
      setBudget("");
      router.push("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="mad-form" onSubmit={handleSubmit} id="quote">
      <div className="mad-form-head">
        <h2>Tell us about your app</h2>
        <p>Share a few details — we typically reply within one business day.</p>
      </div>

      <label>
        <span className="sr-only">Full Name</span>
        <input name="name" required placeholder="Full Name*" autoComplete="name" />
      </label>
      <label>
        <span className="sr-only">Company / Startup Name</span>
        <input name="company" placeholder="Company / Startup Name" autoComplete="organization" />
      </label>
      <label>
        <span className="sr-only">Business Email</span>
        <input name="email" type="email" required placeholder="Business Email*" autoComplete="email" />
      </label>
      <label>
        <span className="sr-only">Phone Number</span>
        <input name="phone" type="tel" required placeholder="Phone Number*" autoComplete="tel" />
      </label>
      <label>
        <span className="sr-only">Project Type</span>
        <select
          name="projectType"
          required
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
        >
          <option value="" disabled>
            Select Project Type
          </option>
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className="sr-only">Budget</span>
        <select
          name="budget"
          required
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >
          <option value="" disabled>
            Select Your Budget
          </option>
          {budgets.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      {error ? (
        <p className="mad-form-error" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" className="mad-btn mad-form-submit" disabled={sending}>
        {sending ? "Sending…" : "Get Free Consultation"}
      </button>
    </form>
  );
}
