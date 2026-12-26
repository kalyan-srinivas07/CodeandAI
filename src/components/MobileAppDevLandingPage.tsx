import Image from "next/image";
import GetFreeAppButton from "@/components/GetFreeAppButton";
import MadInquiryForm from "@/components/MadInquiryForm";
import { madFaqs } from "@/data/mad-faqs";
import {
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_DISPLAY,
  SITE_URL,
  whatsappHref,
} from "@/lib/site";

const shortFaqs = madFaqs.slice(0, 4);

const services = [
  {
    title: "Android apps",
    copy: "Play Store apps for the phones your customers already use.",
  },
  {
    title: "iOS apps",
    copy: "iPhone and iPad apps, from TestFlight to App Store release.",
  },
  {
    title: "Cross-platform",
    copy: "One build for Android and iOS when you want both stores.",
  },
] as const;

const work = [
  {
    id: "dental",
    name: "Galaxy Dental Care",
    line: "10-branch clinic app for appointments and daily operations.",
    href: "https://galaxydentalcare.in/",
    image: "/mad/mad-galaxy-dental-app.jpg",
    alt: "Galaxy Dental Care mobile app",
  },
  {
    id: "legal",
    name: "JusticeHome",
    line: "Advocate app for cases, documents, and the hearing diary.",
    href: "https://justicehome.in/",
    image: "/mad/mad-justicehome-app.jpg",
    alt: "JusticeHome advocate mobile app",
  },
] as const;

const steps = [
  { n: "01", title: "Discover", copy: "Scope, estimate, and must-haves." },
  { n: "02", title: "Design", copy: "Screens you review before build." },
  { n: "03", title: "Build", copy: "Short sprints, demos, and testing." },
  { n: "04", title: "Launch", copy: "Store release and support after." },
] as const;

const quotes = [
  {
    quote:
      "Our clinic system put patients, billing, inventory, and reports in one place.",
    name: "Dr. Sudhakar Rao Malapati",
    org: "Galaxy Dental Care",
    href: "https://galaxydentalcare.in/",
  },
  {
    quote:
      "Advocates can manage cases, documents, and the senior diary without chasing files.",
    name: "B. Shashidhar",
    org: "JusticeHome",
    href: "https://justicehome.in/",
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/mobile-application-development#webpage`,
      url: `${SITE_URL}/mobile-application-development`,
      name: `Mobile App Development Company in Hyderabad · ${SITE_NAME}`,
      description:
        "CodeAI Cloud builds custom Android, iOS, and cross-platform mobile apps in Hyderabad.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/mobile-application-development#faq`,
      mainEntity: shortFaqs.map((item) => ({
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

export default function MobileAppDevLandingPage() {
  return (
    <div className="mad-page mad-calm">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mad-calm-hero" aria-labelledby="mad-hero-heading">
        <div className="mad-calm-shell mad-calm-hero-grid">
          <div className="mad-calm-hero-copy">
            <p className="mad-calm-kicker">Mobile app development · Hyderabad</p>
            <h1 id="mad-hero-heading">Looking for app development?</h1>
            <p className="mad-calm-sub">Custom Android, iOS and cross-platform apps</p>
            <p className="mad-calm-lead">
              CodeAI Cloud builds apps for startups and businesses. Recent work includes
              Galaxy Dental Care and JusticeHome.
            </p>
            <div className="mad-calm-actions">
              <a href="#quote" className="mad-calm-btn mad-calm-btn-solid">
                Book a consultation
              </a>
              <a href={`tel:${SITE_PHONE}`} className="mad-calm-btn mad-calm-btn-solid">
                Call now
              </a>
            </div>
            <ul className="mad-calm-trust">
              <li>Android and iOS</li>
              <li>Hyderabad studio</li>
              <li>Free consultation</li>
            </ul>
          </div>
          <div className="mad-calm-hero-visual">
            <Image
              src="/mad/mad-galaxy-dental-app.jpg"
              alt="Galaxy Dental Care mobile app built by CodeAI Cloud"
              width={1152}
              height={864}
              preload
              sizes="(max-width: 900px) 92vw, 520px"
              className="mad-calm-hero-image"
            />
          </div>
        </div>
      </section>

      <section className="mad-calm-consult" aria-labelledby="mad-consult-heading">
        <div className="mad-calm-shell mad-calm-consult-grid">
          <div>
            <h2 id="mad-consult-heading">Request a consultation</h2>
            <p>Share a few details. We reply within one business day.</p>
          </div>
          <MadInquiryForm />
        </div>
      </section>

      <section className="mad-calm-section" id="services" aria-labelledby="mad-services-heading">
        <div className="mad-calm-shell">
          <div className="mad-calm-section-head">
            <h2 id="mad-services-heading">What we build</h2>
            <p>Android, iOS, and cross-platform apps, planned around your first release.</p>
          </div>
          <ul className="mad-calm-cards">
            {services.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <a href="#quote">Discuss your app</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mad-calm-section mad-calm-work" id="work" aria-labelledby="mad-work-heading">
        <div className="mad-calm-shell">
          <div className="mad-calm-section-head">
            <h2 id="mad-work-heading">Selected work</h2>
            <p>Two live products built for Hyderabad businesses.</p>
          </div>
          <ul className="mad-calm-work-grid">
            {work.map((item) => (
              <li key={item.id} id={item.id}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={1152}
                    height={864}
                    sizes="(max-width: 800px) 92vw, 540px"
                    className="mad-calm-work-image"
                  />
                  <span className="mad-calm-work-copy">
                    <strong>{item.name}</strong>
                    <span>{item.line}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mad-calm-section" id="process" aria-labelledby="mad-process-heading">
        <div className="mad-calm-shell">
          <div className="mad-calm-section-head">
            <h2 id="mad-process-heading">How we work</h2>
            <p>A short path from the first call to store launch.</p>
          </div>
          <ol className="mad-calm-steps">
            {steps.map((item) => (
              <li key={item.n}>
                <span>{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="mad-calm-section"
        id="testimonials"
        aria-labelledby="mad-testimonials-heading"
      >
        <div className="mad-calm-shell">
          <div className="mad-calm-section-head">
            <h2 id="mad-testimonials-heading">What clients say</h2>
          </div>
          <ul className="mad-calm-quotes">
            {quotes.map((item) => (
              <li key={item.org}>
                <blockquote>
                  <p>“{item.quote}”</p>
                </blockquote>
                <p className="mad-calm-quote-name">{item.name}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.org}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mad-calm-section mad-calm-faq" id="faq" aria-labelledby="mad-faq-heading">
        <div className="mad-calm-shell mad-calm-faq-layout">
          <h2 id="mad-faq-heading">Questions</h2>
          <div className="mad-calm-faq-list">
            {shortFaqs.map((item, index) => (
              <details key={item.q} name="mad-faq" open={index === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mad-calm-close" id="contact" aria-labelledby="mad-close-heading">
        <div className="mad-calm-shell mad-calm-close-inner">
          <h2 id="mad-close-heading">Ready to discuss your app?</h2>
          <p>Tell us the idea. We will help you choose the platform and next step.</p>
          <div className="mad-calm-actions">
            <GetFreeAppButton className="mad-calm-btn mad-calm-btn-solid">
              Book a consultation
            </GetFreeAppButton>
            <a href={`tel:${SITE_PHONE}`} className="mad-calm-btn mad-calm-btn-solid">
              Call {SITE_PHONE_DISPLAY}
            </a>
          </div>
          <div className="mad-calm-contact">
            <p>
              phone no: <a href={`tel:${SITE_PHONE}`}>{SITE_PHONE_DISPLAY}</a>
            </p>
            <p>
              Mail: <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
            </p>
            <p>
              Location Address:
              <span>{SITE_ADDRESS}</span>
            </p>
          </div>
        </div>
      </section>

      <div className="mad-sticky-cta" aria-label="Quick actions">
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <a href={`tel:${SITE_PHONE}`}>Call</a>
      </div>
    </div>
  );
}
