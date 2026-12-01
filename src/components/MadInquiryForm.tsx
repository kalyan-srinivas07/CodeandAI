"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { projectTypeForIndustry } from "@/data/mad-industries";
import { submitInquiry } from "@/lib/submitInquiry";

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

const countryCodes = [
  { code: "+91", label: "India (+91)", digits: 10 },
  { code: "+1", label: "USA/Canada (+1)", digits: 10 },
  { code: "+44", label: "UK (+44)", digits: 10 },
  { code: "+971", label: "UAE (+971)", digits: 9 },
  { code: "+65", label: "Singapore (+65)", digits: 8 },
  { code: "+61", label: "Australia (+61)", digits: 9 },
] as const;

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export default function MadInquiryForm() {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneLocal, setPhoneLocal] = useState("");
  const [industryNote, setIndustryNote] = useState("");

  const selectedCountry =
    countryCodes.find((item) => item.code === countryCode) ?? countryCodes[0];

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
    const next = digitsOnly(event.target.value).slice(0, selectedCountry.digits);
    setPhoneLocal(next);
    event.target.setCustomValidity("");
  }

  function handleCountryChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextCode = event.target.value;
    const nextCountry = countryCodes.find((item) => item.code === nextCode) ?? countryCodes[0];
    setCountryCode(nextCountry.code);
    setPhoneLocal((current) => digitsOnly(current).slice(0, nextCountry.digits));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const form = event.currentTarget;
    const phoneInput = form.elements.namedItem("phone") as HTMLInputElement | null;
    const localDigits = digitsOnly(phoneLocal);

    if (localDigits.length < selectedCountry.digits) {
      phoneInput?.setCustomValidity(
        `Enter a ${selectedCountry.digits}-digit phone number for ${selectedCountry.code}.`
      );
      phoneInput?.reportValidity();
      return;
    }

    phoneInput?.setCustomValidity("");
    setSending(true);

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim() || "—";
    const phone = `${countryCode} ${localDigits}`;
    const subject = "Mobile app development inquiry";

    try {
      const result = await submitInquiry(subject, {
        name,
        email,
        phone,
        company,
        projectType: projectType || "Not selected",
        budget: budget || "Not Sure Yet.",
      });

      if (!result.ok) {
        throw new Error(result.error);
      }

      form.reset();
      setProjectType("");
      setBudget("");
      setCountryCode("+91");
      setPhoneLocal("");
      router.push("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message.");
      setSending(false);
    }
  }

  return (
    <form className="mad-form" onSubmit={handleSubmit} id="quote" noValidate={false}>
      <div className="mad-form-head">
        <h2>Get a Free App Consultation &amp; Cost Estimate</h2>
        <p>Share a few details — we typically reply within one business day.</p>
        {industryNote ? <p className="mad-form-industry-note">{industryNote}</p> : null}
      </div>

      <label>
        <span className="sr-only">Full Name</span>
        <input
          name="name"
          required
          placeholder="Full Name*"
          autoComplete="name"
          enterKeyHint="next"
        />
      </label>
      <label>
        <span className="sr-only">Company / Startup Name</span>
        <input
          name="company"
          placeholder="Company / Startup Name"
          autoComplete="organization"
          enterKeyHint="next"
        />
      </label>
      <label>
        <span className="sr-only">Business Email</span>
        <input
          name="email"
          type="email"
          required
          placeholder="Business Email*"
          autoComplete="email"
          inputMode="email"
          enterKeyHint="next"
        />
      </label>

      <div className="mad-phone-field">
        <label className="mad-phone-code">
          <span className="sr-only">Country code</span>
          <select
            name="countryCode"
            value={countryCode}
            onChange={handleCountryChange}
            aria-label="Country code"
          >
            {countryCodes.map((item) => (
              <option key={item.code} value={item.code}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="mad-phone-number">
          <span className="sr-only">Phone Number</span>
          <input
            name="phone"
            type="tel"
            required
            value={phoneLocal}
            onChange={handlePhoneChange}
            placeholder="Phone Number*"
            autoComplete="tel-national"
            inputMode="numeric"
            pattern="[0-9]*"
            enterKeyHint="next"
            aria-describedby="mad-phone-hint"
          />
        </label>
      </div>
      <p id="mad-phone-hint" className="mad-field-hint">
        Digits only — default country code India (+91).
      </p>

      <label>
        <span className="sr-only">Project Type</span>
        <select
          name="projectType"
          required
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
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
        <select name="budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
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
