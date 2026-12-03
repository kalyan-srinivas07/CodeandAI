"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { projectTypeForIndustry } from "@/data/mad-industries";
import { submitInquiry } from "@/lib/submitInquiry";
import { trackLeadSuccess } from "@/lib/track-lead";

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

const budgets = [
  "₹1L – ₹3L",
  "₹3L – ₹5L",
  "₹5L – ₹10L",
  "₹10L+",
  "Not Sure Yet.",
] as const;

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export default function MadInquiryForm({
  formId = "quote",
  leadLocation = "inline",
}: {
  formId?: string;
  leadLocation?: "inline" | "popup";
} = {}) {
  const userEdited = useRef(false);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [phoneLocal, setPhoneLocal] = useState("");
  const [industryNote, setIndustryNote] = useState("");

  function markEdited() {
    userEdited.current = true;
  }

  function clearPersonalFields() {
    if (userEdited.current) return;
    setFullName("");
    setCompany("");
    setEmail("");
    setPhoneLocal("");
  }

  // Strip browser autofill (often applied after paint, not only by password managers)
  useEffect(() => {
    clearPersonalFields();
    const timers = [50, 200, 600].map((ms) => window.setTimeout(clearPersonalFields, ms));

    function onAutofillAnimation(event: AnimationEvent) {
      if (event.animationName !== "mad-autofill-detect") return;
      clearPersonalFields();
    }

    const form = document.getElementById(formId);
    form?.addEventListener("animationstart", onAutofillAnimation as EventListener);
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      form?.removeEventListener("animationstart", onAutofillAnimation as EventListener);
    };
  }, [formId]);

  useEffect(() => {
    function syncIndustryFromUrl() {
      const industry = new URLSearchParams(window.location.search).get("industry");
      const mapped = projectTypeForIndustry(industry);
      if (!mapped) return;

      setProjectType(mapped);
      setIndustryNote(`Pre-selected for ${mapped.replace(" App", "")} — tell us more below.`);
    }

    syncIndustryFromUrl();
    window.addEventListener("popstate", syncIndustryFromUrl);
    return () => window.removeEventListener("popstate", syncIndustryFromUrl);
  }, []);

  useEffect(() => {
    function onIndustrySelected(event: Event) {
      const detail = (event as CustomEvent<string>).detail;
      const mapped = projectTypeForIndustry(detail) || detail;
      if (!mapped) return;
      setProjectType(mapped);
      setIndustryNote(`Pre-selected for ${mapped.replace(" App", "")} — tell us more below.`);
    }

    window.addEventListener("mad-industry-selected", onIndustrySelected);
    return () => window.removeEventListener("mad-industry-selected", onIndustrySelected);
  }, []);

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    markEdited();
    const next = digitsOnly(event.target.value).slice(0, 15);
    setPhoneLocal(next);
    event.target.setCustomValidity("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const localDigits = digitsOnly(phoneLocal);
    if (localDigits.length < 8) {
      phoneInputRef.current?.setCustomValidity("Enter a valid phone number.");
      phoneInputRef.current?.reportValidity();
      return;
    }

    phoneInputRef.current?.setCustomValidity("");
    setSending(true);

    const name = fullName.trim();
    const mail = email.trim();
    const org = company.trim() || "—";
    const phone = localDigits;
    const subject = "Mobile app development inquiry";

    try {
      const result = await submitInquiry(subject, {
        name,
        email: mail,
        phone,
        company: org,
        projectType: projectType || "Not selected",
        budget: budget || "Not Sure Yet.",
      });

      if (!result.ok) {
        throw new Error(result.error);
      }

      trackLeadSuccess(leadLocation);

      userEdited.current = false;
      setFullName("");
      setCompany("");
      setEmail("");
      setProjectType("");
      setBudget("");
      setPhoneLocal("");
      setIndustryNote("");
      // Full load so GTM's page-view trigger on /thank-you can fire.
      window.location.assign("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message.");
      setSending(false);
    }
  }

  return (
    <form
      className="mad-form"
      onSubmit={handleSubmit}
      id={formId}
      method="post"
      autoComplete="off"
      data-lpignore="true"
      data-1p-ignore="true"
      data-form-type="other"
    >
      {/* Absorb leftover browser autofill — keep autocomplete off so the form stays disabled */}
      <div className="mad-form-autofill-trap" aria-hidden="true">
        <input tabIndex={-1} name="name" autoComplete="off" defaultValue="" />
        <input tabIndex={-1} name="email" type="text" autoComplete="off" defaultValue="" />
        <input tabIndex={-1} name="phone" type="text" autoComplete="off" defaultValue="" />
        <input tabIndex={-1} name="company" autoComplete="off" defaultValue="" />
      </div>

      <div className="mad-form-head">
        <h2>Free app consultation &amp; cost estimate</h2>
        <p>Share a few project details — we typically reply within one business day.</p>
        {industryNote ? <p className="mad-form-industry-note">{industryNote}</p> : null}
      </div>

      <label>
        <span className="sr-only">Full Name</span>
        <input
          name="cac_inquiry_fullname"
          required
          value={fullName}
          onChange={(e) => {
            markEdited();
            setFullName(e.target.value);
          }}
          placeholder="Full Name*"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="words"
          spellCheck={false}
          data-1p-ignore="true"
          data-lpignore="true"
          data-form-type="other"
          enterKeyHint="next"
        />
      </label>
      <label>
        <span className="sr-only">Company / Startup Name</span>
        <input
          name="cac_inquiry_org"
          value={company}
          onChange={(e) => {
            markEdited();
            setCompany(e.target.value);
          }}
          placeholder="Company / Startup Name"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          data-1p-ignore="true"
          data-lpignore="true"
          data-form-type="other"
          enterKeyHint="next"
        />
      </label>
      <label>
        <span className="sr-only">Business Email</span>
        <input
          name="cac_inquiry_mail"
          type="text"
          required
          value={email}
          onChange={(e) => {
            markEdited();
            setEmail(e.target.value);
          }}
          placeholder="Business Email*"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          inputMode="email"
          pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
          title="Enter a valid email address"
          data-1p-ignore="true"
          data-lpignore="true"
          data-form-type="other"
          enterKeyHint="next"
        />
      </label>

      <div className="mad-phone-field">
        <label className="mad-phone-number">
          <span className="sr-only">Phone Number</span>
          <input
            ref={phoneInputRef}
            name="cac_inquiry_mobile"
            type="text"
            required
            value={phoneLocal}
            onChange={handlePhoneChange}
            placeholder="Phone Number*"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            inputMode="numeric"
            pattern="[0-9]*"
            data-1p-ignore="true"
            data-lpignore="true"
            data-form-type="other"
            enterKeyHint="next"
          />
        </label>
      </div>

      <label>
        <span className="sr-only">Project Type</span>
        <select
          name="cac_inquiry_project"
          required
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          autoComplete="off"
          data-form-type="other"
        >
          <option value="" disabled>
            Select Project Type*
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
          name="cac_inquiry_budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          autoComplete="off"
          data-form-type="other"
        >
          <option value="">Budget (optional)</option>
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
      <p className="mad-form-privacy">
        Your idea is 100% confidential. NDA available on request.
      </p>
    </form>
  );
}
