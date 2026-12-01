import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="landing-section landing-section-muted min-h-screen">
      <div className="landing-shell">
        <div className="landing-section-head">
          <p className="landing-kicker">Thank You</p>
          <h1 className="font-display text-4xl text-[var(--ink-deep)]">Inquiry received.</h1>
          <p className="landing-lead">
            Thanks for reaching out. We have received your inquiry and will get back to you soon.
          </p>
        </div>
        <div className="landing-cta-row">
          <Link href="/" className="btn-learn-more">
            Back to Home
          </Link>
          <Link href="/mobile-application-development#quote" className="btn-ghost">
            Submit Another Inquiry
          </Link>
        </div>
      </div>
    </main>
  );
}
