import Link from "next/link";
import MadInquiryForm from "@/components/MadInquiryForm";
import { madFaqs } from "@/data/mad-faqs";
import {
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_DISPLAY,
  SITE_URL,
} from "@/lib/site";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "20+", label: "Projects Delivered" },
  { value: "10+", label: "Team Members" },
];

const services = [
  {
    title: "Android App Development",
    copy: "Native and hybrid Android apps built for performance, security, and Play Store readiness.",
  },
  {
    title: "iOS App Development",
    copy: "Polished iPhone and iPad experiences with store-ready release support.",
  },
  {
    title: "Cross-Platform Apps",
    copy: "Flutter and React Native when a shared codebase ships faster without cutting quality.",
  },
  {
    title: "UI/UX Design",
    copy: "Clear flows and modern interfaces that make complex products easy to use.",
  },
  {
    title: "Custom Business Apps",
    copy: "Operations, workflows, and customer platforms built for real teams.",
  },
  {
    title: "Maintenance & Support",
    copy: "Updates, monitoring, and improvements that keep your app reliable after launch.",
  },
];

const industries = [
  {
    id: "healthcare",
    eyebrow: "Healthcare & Clinics",
    title: "Clinic software that staff actually use every day",
    copy: "Patient records, appointments, billing, inventory, and reports in one place — the same approach we used for Galaxy Dental Care. Built for real clinic workflows, not generic templates.",
    cta: "Discuss a Clinic App",
    visual: "health" as const,
    reverse: false,
    mock: { app: "Clinic Desk", line: "Patients · Billing · Stock", stat: "12", statLabel: "Visits today" },
  },
  {
    id: "legal",
    eyebrow: "Legal Practices",
    title: "Case and practice tools for advocate teams",
    copy: "Case files, document trails, internal notes, diaries, and assignments without chasing papers across desks — the model behind JusticeHome for growing legal practices.",
    cta: "Plan a Legal Practice App",
    visual: "edtech" as const,
    reverse: true,
    mock: { app: "CaseBoard", line: "Cases · Docs · Diary", stat: "36", statLabel: "Open matters" },
  },
  {
    id: "commerce",
    eyebrow: "Retail & Commerce",
    title: "Storefront and order apps that match how you sell",
    copy: "Catalogs, carts, payments, and order tracking shaped around your catalog and ops — whether you sell online, in-store, or both. Scoped so you launch an affordable first version and grow features later.",
    cta: "Scope a Commerce App",
    visual: "grocery" as const,
    reverse: false,
    mock: { app: "ShopFlow", line: "Catalog · Cart · Orders", stat: "24", statLabel: "Orders today" },
  },
  {
    id: "business",
    eyebrow: "Internal Business Apps",
    title: "Custom apps for operations, field teams, and customers",
    copy: "Replace spreadsheets and chat threads with focused Android and iOS apps for your processes — bookings, approvals, field updates, and dashboards your team can run without a learning curve.",
    cta: "Map Your Business App",
    visual: "food" as const,
    reverse: true,
    mock: { app: "OpsPulse", line: "Tasks · Field · Reports", stat: "48", statLabel: "Tasks closed" },
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/mobile-application-development#webpage`,
      url: `${SITE_URL}/mobile-application-development`,
      name: `Mobile Application Development · ${SITE_NAME}`,
      description:
        "Custom mobile application development for Android, iOS, and cross-platform products.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/mobile-application-development#faq`,
      mainEntity: madFaqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

function IndustryVisual({
  kind,
  mock,
}: {
  kind: (typeof industries)[number]["visual"];
  mock: (typeof industries)[number]["mock"];
}) {
  return (
    <div className={`mad-visual mad-visual-${kind}`} aria-hidden="true">
      <div className="mad-visual-phone mad-visual-phone-main">
        <div className="mad-visual-screen">
          <p className="mad-visual-app">{mock.app}</p>
          <p className="mad-visual-line">{mock.line}</p>
          <div className="mad-visual-stat">
            <strong>{mock.stat}</strong>
            <span>{mock.statLabel}</span>
          </div>
          <div className="mad-visual-bars">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className="mad-visual-phone mad-visual-phone-side">
        <div className="mad-visual-screen mad-visual-screen-alt">
          <p className="mad-visual-app">Team view</p>
          <div className="mad-visual-bars">
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MobileAppDevLandingPage() {
  return (
    <div className="mad-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mad-hero">
        <div className="mad-shell mad-hero-grid">
          <div className="mad-hero-copy">
            <p className="mad-badge">Mobile App Development · {SITE_NAME}</p>
            <h1>
              Affordable mobile apps
              <span className="mad-hero-accent"> built to ship</span>
            </h1>
            <p className="mad-hero-lead">
              CodeAI Cloud designs and develops Android, iOS, and cross-platform apps for
              clinics, practices, retail, and internal teams — with clear pricing and a path
              from idea to store release.
            </p>
            <ul className="mad-stats" aria-label="Highlights">
              {stats.map((item) => (
                <li key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
            <div className="mad-hero-actions">
              <a href="#quote" className="mad-btn mad-btn-light">
                Get a Free Consultation
              </a>
              <a href={`tel:${SITE_PHONE}`} className="mad-btn mad-btn-ghost">
                Call {SITE_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div className="mad-hero-form-wrap">
            <MadInquiryForm />
          </div>
        </div>
      </section>

      <section className="mad-section mad-intro" aria-labelledby="mad-intro-heading">
        <div className="mad-shell mad-split">
          <div>
            <h2 id="mad-intro-heading">Software shaped around how your business runs</h2>
            <p>
              We build custom mobile and web products with clean UI, solid backends, and
              architecture you can extend — so the first release is useful and the next release
              does not force a rewrite.
            </p>
            <p>
              From discovery to store submission, you get scoped delivery, regular demos, and
              an affordable path that matches your goals instead of a bloated feature list.
            </p>
            <a href="#quote" className="mad-btn mad-btn-primary">
              Book a Discovery Call
            </a>
          </div>
          <div className="mad-intro-visual" aria-hidden="true">
            <div className="mad-intro-phone">
              <div className="mad-intro-screen">
                <p className="mad-visual-app">CodeAI Cloud</p>
                <p className="mad-visual-line">Design · Build · Launch</p>
                <div className="mad-visual-stat mad-visual-stat-gold">
                  <strong>6</strong>
                  <span>Delivery steps</span>
                </div>
                <div className="mad-visual-bars">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {industries.map((item) => (
        <section
          key={item.id}
          id={item.id}
          className={`mad-section mad-industry ${item.reverse ? "mad-industry-reverse" : ""}`}
          aria-labelledby={`mad-${item.id}-heading`}
        >
          <div className="mad-shell mad-split">
            <IndustryVisual kind={item.visual} mock={item.mock} />
            <div>
              <p className="mad-kicker">{item.eyebrow}</p>
              <h2 id={`mad-${item.id}-heading`}>{item.title}</h2>
              <p>{item.copy}</p>
              <a href="#quote" className="mad-btn mad-btn-outline">
                {item.cta}
              </a>
            </div>
          </div>
        </section>
      ))}

      <section className="mad-section mad-services" id="services" aria-labelledby="mad-services-heading">
        <div className="mad-shell">
          <div className="mad-section-head">
            <p className="mad-kicker">What we deliver</p>
            <h2 id="mad-services-heading">End-to-end mobile application development</h2>
            <p>
              Android, iOS, cross-platform, UI/UX, and ongoing support — one team from kickoff
              to launch.
            </p>
          </div>
          <ul className="mad-service-grid">
            {services.map((service) => (
              <li key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </li>
            ))}
          </ul>
          <div className="mad-services-cta">
            <a href="#quote" className="mad-btn mad-btn-primary">
              Start Your App Project
            </a>
          </div>
        </div>
      </section>

      <section className="mad-section mad-faq" id="faq" aria-labelledby="mad-faq-heading">
        <div className="mad-shell mad-faq-layout">
          <div>
            <p className="mad-kicker">FAQ</p>
            <h2 id="mad-faq-heading">Frequently asked questions</h2>
          </div>
          <div className="mad-faq-list">
            {madFaqs.map((item, index) => (
              <details key={item.q} className="mad-faq-item" open={index === 0}>
                <summary>
                  <span>{item.q}</span>
                  <span className="mad-faq-icon" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mad-section mad-bottom-cta" aria-labelledby="mad-bottom-heading">
        <div className="mad-shell mad-bottom-inner">
          <h2 id="mad-bottom-heading">Ready to build your mobile application?</h2>
          <p>
            Get a free consultation and a clear path from idea to launch —
            Android, iOS, or cross-platform.
          </p>
          <div className="mad-hero-actions">
            <a href="#quote" className="mad-btn mad-btn-light">
              Get Free Consultation
            </a>
            <a
              href={`https://wa.me/${SITE_PHONE.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mad-btn mad-btn-ghost"
            >
              WhatsApp
            </a>
            <a href={`mailto:${SITE_EMAIL}`} className="mad-btn mad-btn-ghost">
              {SITE_EMAIL}
            </a>
          </div>
        </div>
      </section>

      <div className="mad-floating" aria-label="Quick contact">
        <a
          href={`https://wa.me/${SITE_PHONE.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mad-floating-btn mad-floating-wa"
        >
          WhatsApp
        </a>
        <a href={`tel:${SITE_PHONE}`} className="mad-floating-btn mad-floating-call">
          Call
        </a>
      </div>

      <p className="mad-seo-note">
        <Link href="/">Back to {SITE_NAME} home</Link>
      </p>
    </div>
  );
}
