"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { SITE_EMAIL } from "@/lib/site";
import { submitInquiry } from "@/lib/submitInquiry";

const platforms = [
  "Web app",
  "Android",
  "iPhone",
  "Enterprise software",
  "Full digital solution",
  "Not sure yet",
] as const;

const MAIL_TO = SITE_EMAIL;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [platform, setPlatform] = useState<(typeof platforms)[number]>("Web app");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSending(true);

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim() || "—";
    const company = String(data.get("company") || "").trim() || "—";
    const message = String(data.get("message") || "").trim();

    try {
      const result = await submitInquiry("Website inquiry", {
        name,
        email,
        phone,
        company,
        platform,
        message,
      });

      if (!result.ok) {
        throw new Error(result.error);
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="pt-[4.25rem]">
      <section className="contact-split">
        <div className="contact-split-panel">
          <div className="contact-split-grid" aria-hidden="true" />
          <div className="relative z-10 mx-auto flex h-full max-w-xl flex-col justify-center px-5 py-16 md:px-10 md:py-24">
            <p className="page-banner-eyebrow">Contact</p>
            <h1 className="site-heading mt-4 text-white">
              Tell us what you&apos;re building.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/75 md:text-lg">
              Share your digital need — a web product, mobile app, enterprise
              system, or full software solution. We typically reply within two
              business days.
            </p>

            <div className="mt-10 space-y-6 border-t border-white/15 pt-8">
              <p>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                  Phone
                </span>
                <br />
                <a
                  href="tel:+918328670576"
                  className="link-underline mt-2 inline-block text-lg text-white"
                >
                  8328670576
                </a>
              </p>
              <p>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                  Email
                </span>
                <br />
                <a
                  href={`mailto:${MAIL_TO}`}
                  className="link-underline mt-2 inline-block break-all text-base text-white md:text-lg"
                >
                  {MAIL_TO}
                </a>
              </p>
            </div>

            <Link href="/services" className="btn-learn-more mt-10 inline-flex w-fit">
              Learn more
            </Link>
          </div>
        </div>

        <div className="contact-split-form">
          <div className="form-panel !border-0 !bg-transparent !p-0 !shadow-none">
            {submitted ? (
              <div className="flex min-h-[360px] flex-col justify-center">
                <p className="eyebrow">Message sent</p>
                <h2 className="site-heading mt-3 text-fog">
                  Thanks — we&apos;ll be in touch.
                </h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-mist">
                  Your {platform.toLowerCase()} inquiry was received. We typically
                  reply within two business days ({MAIL_TO}).
                </p>
                <button
                  type="button"
                  className="btn-learn-more mt-8 w-fit"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" autoComplete="off">
                <fieldset>
                  <legend className="mb-3 text-sm font-medium text-mist">
                    What do you need?
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {platforms.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPlatform(option)}
                        className={`choice-chip ${platform === option ? "choice-chip-active" : ""}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  <input type="hidden" name="platform" value={platform} />
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-mist">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      className="field"
                      placeholder="Your name"
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                      data-1p-ignore="true"
                      data-lpignore="true"
                      readOnly
                      onFocus={(e) => e.currentTarget.removeAttribute("readOnly")}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-mist">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="field"
                      placeholder="you@company.com"
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                      data-1p-ignore="true"
                      data-lpignore="true"
                      readOnly
                      onFocus={(e) => e.currentTarget.removeAttribute("readOnly")}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-mist">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="field"
                      placeholder="8328670576"
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                      data-1p-ignore="true"
                      data-lpignore="true"
                      readOnly
                      onFocus={(e) => e.currentTarget.removeAttribute("readOnly")}
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="mb-2 block text-sm font-medium text-mist">
                      Company <span className="text-mute">(optional)</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      className="field"
                      placeholder="Company name"
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                      data-1p-ignore="true"
                      data-lpignore="true"
                      readOnly
                      onFocus={(e) => e.currentTarget.removeAttribute("readOnly")}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-mist">
                    Project brief
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    className="field"
                    placeholder="What should the app do? Any timeline or must-haves?"
                    autoComplete="off"
                    data-1p-ignore="true"
                    data-lpignore="true"
                  />
                </div>

                {error ? (
                  <p className="text-sm leading-relaxed text-[#b85f62]" role="alert">
                    {error}
                  </p>
                ) : null}

                <button type="submit" className="btn-learn-more" disabled={sending}>
                  {sending ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
