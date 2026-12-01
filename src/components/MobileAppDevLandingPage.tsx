import Image from "next/image";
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

type FeaturedCase = {
  id: string;
  featured: boolean;
  eyebrow: string;
  title: string;
  copy: string;
  href: string;
  image: string;
  imageAlt: string;
  mobileImage?: string;
  mobileImageAlt?: string;
  showcaseBrand: string;
  showcaseLine: string;
  metrics?: { value: string; label: string }[];
  bullets: string[];
  reverse: boolean;
};

const featuredCases: FeaturedCase[] = [
  {
    id: "dental",
    featured: true,
    eyebrow: "Flagship partner · Dental · Hyderabad",
    title: "Galaxy Dental Care — 10 branches, one system",
    copy: "Our flagship dental partnership. We are the software partner for one of Hyderabad’s top dental clinics — powering patients, appointments, treatment plans, billing, inventory, and reporting across a 10-branch network.",
    href: "https://galaxydentalcare.in/",
    image: "/mad/mad-galaxy-dental-web.jpg",
    imageAlt: "Galaxy Dental Care clinic web application on laptop",
    mobileImage: "/mad/mad-galaxy-dental-app.jpg",
    mobileImageAlt: "Galaxy Dental Care dental mobile app on phone",
    showcaseBrand: "Galaxy Dental Care",
    showcaseLine: "Clinic web app + mobile app for appointments, patients, and billing",
    metrics: [
      { value: "10", label: "Branches" },
      { value: "HYD", label: "Hyderabad" },
      { value: "Live", label: "In production" },
    ],
    bullets: [
      "Patients, appointments, and treatment plans across locations",
      "Billing, inventory, and branch-level reporting",
      "Production software for a 10-branch Hyderabad network",
    ],
    reverse: false,
  },
  {
    id: "legal",
    featured: false,
    eyebrow: "Also featured · Law companies",
    title: "JusticeHome — advocate practice tools that stay clear",
    copy: "Working with one of the top advocate practices. Case files, documents, diaries, and assignments without chasing papers across desks.",
    href: "https://justicehome.in/",
    image: "/mad/mad-justicehome-web.jpg",
    imageAlt: "JusticeHome practice web application on laptop",
    mobileImage: "/mad/mad-justicehome-app.jpg",
    mobileImageAlt: "JusticeHome advocate mobile app on phone",
    showcaseBrand: "JusticeHome",
    showcaseLine: "Practice web app + mobile app for cases, documents, and diary",
    bullets: [
      "Case and matter tracking with status clarity",
      "Documents, senior diary, and hearing reminders",
      "Team assignments built for real chambers",
    ],
    reverse: true,
  },
];

const industryGrid = [
  {
    id: "healthcare",
    title: "Healthcare",
    line: "Clinics, OPD, and care-team workflows",
    image: "/mad/mad-healthcare.jpg",
    imageAlt: "Healthcare clinic mobile app UI mockup",
  },
  {
    id: "commerce",
    title: "Retail & Commerce",
    line: "Catalog, cart, payments, and orders",
    image: "/mad/mad-commerce.jpg",
    imageAlt: "Ecommerce shopping mobile app UI mockup",
  },
  {
    id: "startups",
    title: "Startups & MVPs",
    line: "Focused first releases that ship fast",
    image: "/mad/mad-startup.jpg",
    imageAlt: "Startup MVP mobile app UI mockup",
  },
  {
    id: "education",
    title: "Education & EdTech",
    line: "Courses, batches, quizzes, and fees",
    image: "/mad/mad-education.jpg",
    imageAlt: "EdTech learning mobile app UI mockup",
  },
  {
    id: "real-estate",
    title: "Real Estate",
    line: "Listings, leads, and site visits",
    image: "/mad/mad-realty.jpg",
    imageAlt: "Real estate listings mobile app UI mockup",
  },
  {
    id: "logistics",
    title: "Logistics & Field",
    line: "Dispatch, tracking, and proof of delivery",
    image: "/mad/mad-logistics.jpg",
    imageAlt: "Logistics delivery tracking mobile app UI mockup",
  },
  {
    id: "business",
    title: "Internal Business",
    line: "Approvals, tasks, and team dashboards",
    image: "/mad/mad-business.jpg",
    imageAlt: "Internal business operations mobile app UI mockup",
  },
];

const testimonials = [
  {
    quote:
      "Our clinic management system changed how we run day to day — patients, billing, inventory, and reports in one place. The team understood dental operations and delivered software we actually use.",
    name: "Clinic Leadership",
    role: "Galaxy Dental Care",
    href: "https://galaxydentalcare.in/",
  },
  {
    quote:
      "JusticeHome gave our advocates a clear way to manage cases, documents, internal communication, and the senior diary. We can see assignments and events without chasing files across desks.",
    name: "Practice Team",
    role: "JusticeHome",
    href: "https://justicehome.in/",
  },
];

const techBadges = [
  "Flutter",
  "React Native",
  "Kotlin",
  "Swift",
  "Next.js",
  "Node.js",
  "Firebase",
  "AWS",
];

const trustItems = [
  "Galaxy Dental Care",
  "JusticeHome",
  "Android",
  "iOS",
  "Flutter",
  "React Native",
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
        "Healthcare apps, dental care clinic software, and apps for law companies — custom Android, iOS, and cross-platform development by CodeAI Cloud.",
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

function HeroProductCard({
  href,
  tone,
  label,
  title,
  sub,
  stat,
  statLabel,
  webImage,
  webAlt,
  mobileImage,
  mobileAlt,
}: {
  href: string;
  tone: "dental" | "legal";
  label: string;
  title: string;
  sub?: string;
  stat: string;
  statLabel: string;
  webImage: string;
  webAlt: string;
  mobileImage: string;
  mobileAlt: string;
}) {
  return (
    <a href={href} className={`mad-hero-product mad-hero-product-${tone}`}>
      <div className="mad-hero-product-meta">
        <p className="mad-hero-product-label">{label}</p>
        <p className="mad-hero-product-title">{title}</p>
        {sub ? <p className="mad-hero-product-sub">{sub}</p> : null}
        <div className="mad-hero-product-stat">
          <strong>{stat}</strong>
          <span>{statLabel}</span>
        </div>
      </div>
      <div className="mad-hero-product-stage" aria-hidden="true">
        <div className="mad-hero-product-web">
          <Image src={webImage} alt={webAlt} fill sizes="(max-width: 900px) 70vw, 280px" />
        </div>
        <div className="mad-hero-product-mobile">
          <Image src={mobileImage} alt={mobileAlt} fill sizes="(max-width: 900px) 30vw, 110px" />
        </div>
      </div>
    </a>
  );
}

function HeroPhones() {
  return (
    <div className="mad-hero-products">
      <HeroProductCard
        href="#dental"
        tone="dental"
        label="Galaxy Dental Care"
        title="10 branches"
        sub="Hyderabad · Live"
        stat="10"
        statLabel="Clinic network"
        webImage="/mad/mad-galaxy-dental-web.jpg"
        webAlt="Galaxy Dental Care clinic web application on laptop"
        mobileImage="/mad/mad-galaxy-dental-app.jpg"
        mobileAlt="Galaxy Dental Care dental mobile app on phone"
      />
      <HeroProductCard
        href="#legal"
        tone="legal"
        label="JusticeHome"
        title="Matters live"
        stat="36"
        statLabel="Open cases"
        webImage="/mad/mad-justicehome-web.jpg"
        webAlt="JusticeHome practice web application on laptop"
        mobileImage="/mad/mad-justicehome-app.jpg"
        mobileAlt="JusticeHome advocate mobile app on phone"
      />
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
        <div className="mad-hero-band" aria-hidden="true" />
        <div className="mad-shell mad-hero-grid">
          <div className="mad-hero-form-wrap">
            <MadInquiryForm />
          </div>

          <div className="mad-hero-copy">
            <h1>
              Affordable mobile apps
              <span className="mad-hero-accent"> built to ship</span>
            </h1>
            <div className="mad-hero-intro">
              <p className="mad-hero-topline mad-hero-topline-gold">
                Flagship partner: Galaxy Dental Care — software for one of Hyderabad&apos;s top
                dental clinics, across 10 branches.
              </p>
              <p className="mad-hero-topline mad-hero-topline-soft">
                We keep a minimal client list on purpose. Galaxy is our standout dental engagement;
                we also build apps for law companies through JusticeHome with the same focused
                model.
              </p>
            </div>

            <HeroPhones />

            <div className="mad-hero-highlights">
              <a href="#dental" className="mad-hero-highlight mad-hero-highlight-featured">
                <span className="mad-hero-highlight-label">Flagship · Dental · Hyderabad</span>
                <strong>Galaxy Dental Care</strong>
                <span>
                  10-branch clinic network — patients, billing, inventory, and reporting in one
                  production system.
                </span>
                <span className="mad-hero-highlight-meta">
                  <span>10 branches</span>
                  <span>Hyderabad</span>
                  <span>Live partner</span>
                </span>
              </a>
              <a href="#legal" className="mad-hero-highlight mad-hero-highlight-secondary">
                <span className="mad-hero-highlight-label">Also · Law companies</span>
                <strong>JusticeHome</strong>
                <span>
                  Apps for one of the top advocate practices — cases, documents, and diary.
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mad-proof" aria-label="Trusted partners and platforms">
        <div className="mad-shell mad-proof-row">
          <a
            href="https://galaxydentalcare.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="mad-proof-chip mad-proof-chip-featured"
          >
            Galaxy Dental Care · 10 branches
          </a>
          {trustItems
            .filter((item) => item !== "Galaxy Dental Care")
            .map((item) => (
              <span key={item} className="mad-proof-chip">
                {item}
              </span>
            ))}
          <a href={`tel:${SITE_PHONE}`} className="mad-proof-chip mad-proof-chip-cta">
            Call {SITE_PHONE_DISPLAY}
          </a>
          <a
            href={`https://wa.me/${SITE_PHONE.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mad-proof-chip mad-proof-chip-cta"
          >
            WhatsApp
          </a>
        </div>
      </section>

      <section className="mad-section mad-intro" aria-labelledby="mad-intro-heading">
        <div className="mad-shell">
          <div className="mad-intro-head">
            <p className="mad-eyebrow">How we work</p>
            <h2 id="mad-intro-heading">Software shaped around how your business runs</h2>
            <p className="mad-intro-lead">
              We have <strong className="mad-text-gold">minimal clients</strong> by design — not a
              long roster. Our flagship dental partnership is{" "}
              <strong className="mad-text-gold">Galaxy Dental Care</strong> — one of Hyderabad&apos;s
              top dental clinics, with <strong className="mad-text-gold">10 branches</strong> on a
              shared production system. We also support a leading advocate practice via JusticeHome.
              More industries sit in a compact grid below. Scoped delivery, regular demos, and an
              affordable path from discovery to launch.
            </p>
          </div>

          <ol className="mad-process">
            <li>
              <span className="mad-process-step" aria-hidden="true">
                01
              </span>
              <h3>Discover</h3>
              <p>Goals, users, and scope — a clear brief before a single screen is built.</p>
            </li>
            <li>
              <span className="mad-process-step" aria-hidden="true">
                02
              </span>
              <h3>Design</h3>
              <p>Flows and UI shaped around real clinic and practice workflows.</p>
            </li>
            <li>
              <span className="mad-process-step" aria-hidden="true">
                03
              </span>
              <h3>Build</h3>
              <p>Android, iOS, or cross-platform with solid backends you can extend.</p>
            </li>
            <li>
              <span className="mad-process-step" aria-hidden="true">
                04
              </span>
              <h3>Launch</h3>
              <p>Store release, handoff, and focused support after go-live.</p>
            </li>
          </ol>

          <div className="mad-intro-cta">
            <a href="#quote" className="mad-btn mad-btn-solid">
              Book a Discovery Call
            </a>
          </div>
        </div>
      </section>

      <section className="mad-cases" aria-label="Featured client work">
        {featuredCases.map((item) => (
          <article
            key={item.id}
            id={item.id}
            className={`mad-case${item.featured ? " mad-case-featured" : ""}${item.reverse ? " mad-case-reverse" : ""}`}
          >
            <div className="mad-shell mad-case-grid">
              <div
                className={`mad-case-media mad-case-media-${item.id}${item.mobileImage ? " mad-case-media-pair" : ""}`}
              >
                {item.mobileImage ? (
                  <div className="mad-case-pair">
                    <div className="mad-case-pair-web">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 900px) 100vw, 560px"
                        className="mad-case-image"
                        priority={item.featured}
                      />
                    </div>
                    <div className="mad-case-pair-mobile">
                      <Image
                        src={item.mobileImage}
                        alt={item.mobileImageAlt || item.imageAlt}
                        fill
                        sizes="(max-width: 900px) 40vw, 220px"
                        className="mad-case-image"
                        priority={item.featured}
                      />
                    </div>
                  </div>
                ) : (
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 560px"
                    className="mad-case-image"
                    priority={item.featured}
                  />
                )}
                <div className="mad-case-media-overlay">
                  {item.featured ? (
                    <span className="mad-case-badge">Flagship partner</span>
                  ) : (
                    <span className="mad-case-badge mad-case-badge-soft">Featured partner</span>
                  )}
                  <div className="mad-case-media-copy">
                    <strong>{item.showcaseBrand}</strong>
                    <span>{item.showcaseLine}</span>
                  </div>
                </div>
              </div>
              <div className="mad-case-copy">
                <p className="mad-eyebrow">{item.eyebrow}</p>
                <h2>{item.title}</h2>
                <p>{item.copy}</p>
                {item.metrics ? (
                  <ul className="mad-case-metrics" aria-label="Galaxy Dental Care highlights">
                    {item.metrics.map((metric) => (
                      <li key={metric.label}>
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <ul className="mad-content-points">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="mad-case-actions">
                  <a href="#quote" className="mad-btn mad-btn-solid">
                    {item.featured ? "Discuss a Dental Clinic App" : "Discuss a Similar App"}
                  </a>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mad-btn mad-btn-line-dark"
                  >
                    Visit {item.id === "dental" ? "Galaxy Dental Care" : "JusticeHome"}
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mad-section mad-industry-grid-section" aria-labelledby="mad-industries-heading">
        <div className="mad-shell">
          <div className="mad-section-head mad-section-head-light">
            <p className="mad-eyebrow">More industries</p>
            <h2 id="mad-industries-heading">Apps across growing verticals</h2>
            <p>
              Beyond dental and law, we build focused products for clinics, commerce, startups, and
              operations teams.
            </p>
          </div>
          <ul className="mad-industry-grid">
            {industryGrid.map((item) => (
              <li key={item.id}>
                <a href="#quote" className="mad-industry-tile" id={item.id}>
                  <span className="mad-industry-tile-media">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 700px) 100vw, 280px"
                    />
                  </span>
                  <span className="mad-industry-tile-copy">
                    <strong>{item.title}</strong>
                    <span>{item.line}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mad-section mad-services" id="services" aria-labelledby="mad-services-heading">
        <div className="mad-shell">
          <div className="mad-section-head">
            <p className="mad-eyebrow mad-eyebrow-on-dark">What we deliver</p>
            <h2 id="mad-services-heading">End-to-end mobile application development</h2>
            <p>
              Android, iOS, cross-platform, UI/UX, and ongoing support — one team from kickoff to
              launch.
            </p>
          </div>
          <ol className="mad-service-list">
            {services.map((service, index) => (
              <li key={service.title}>
                <span className="mad-service-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mad-services-cta">
            <a href="#quote" className="mad-btn mad-btn-solid-gold">
              Start Your App Project
            </a>
          </div>
        </div>
      </section>

      <section className="mad-section mad-testimonials" aria-labelledby="mad-testimonials-heading">
        <div className="mad-shell">
          <div className="mad-section-head mad-section-head-light">
            <p className="mad-eyebrow">Social proof</p>
            <h2 id="mad-testimonials-heading">What partners say when the software ships</h2>
          </div>
          <ul className="mad-testimonial-grid">
            {testimonials.map((item) => (
              <li key={item.role}>
                <blockquote
                  className={
                    item.role === "Galaxy Dental Care" ? "mad-testimonial-featured" : undefined
                  }
                >
                  {item.role === "Galaxy Dental Care" ? (
                    <p className="mad-testimonial-kicker">Flagship partner</p>
                  ) : null}
                  <p>“{item.quote}”</p>
                  <footer>
                    <strong>{item.name}</strong>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.role}
                    </a>
                  </footer>
                </blockquote>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mad-section mad-tech" aria-labelledby="mad-tech-heading">
        <div className="mad-shell">
          <div className="mad-section-head mad-section-head-light">
            <p className="mad-eyebrow">Stack</p>
            <h2 id="mad-tech-heading">Modern tools for mobile and cloud products</h2>
          </div>
          <ul className="mad-tech-badges">
            {techBadges.map((badge) => (
              <li key={badge}>{badge}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mad-section mad-faq" id="faq" aria-labelledby="mad-faq-heading">
        <div className="mad-shell mad-faq-layout">
          <div>
            <p className="mad-eyebrow">FAQ</p>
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
          <p className="mad-brand mad-brand-light">{SITE_NAME}</p>
          <h2 id="mad-bottom-heading">Ready to build your mobile application?</h2>
          <p>
            Free consultation and a clear path from idea to launch — Android, iOS, or
            cross-platform.
          </p>
          <div className="mad-hero-actions">
            <a href="#quote" className="mad-btn mad-btn-solid-gold">
              Get Free Consultation
            </a>
            <a
              href={`https://wa.me/${SITE_PHONE.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mad-btn mad-btn-line"
            >
              WhatsApp
            </a>
            <a href={`mailto:${SITE_EMAIL}`} className="mad-btn mad-btn-line">
              Email
            </a>
          </div>
        </div>
      </section>

      <div className="mad-sticky-cta" aria-label="Quick actions">
        <a href="#quote">Get consultation</a>
      </div>

      <p className="mad-seo-note">
        <Link href="/">Back to {SITE_NAME} home</Link>
      </p>
    </div>
  );
}
