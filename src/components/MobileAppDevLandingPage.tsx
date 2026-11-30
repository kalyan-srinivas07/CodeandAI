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

const industries = [
  {
    id: "dental",
    num: "01",
    eyebrow: "Dental Care Apps",
    title: "Dental clinic software for multi-branch practices",
    copy: "We are the software partner for Galaxy Dental Care — one of the topmost dental clinics in Hyderabad, with 10 branches. The same depth of dental workflow design is available for clinics that need appointments, treatment plans, billing, and inventory across locations.",
    points: [
      "Multi-branch patient and appointment management",
      "Treatment plans, procedures, and follow-ups",
      "Dental billing, estimates, and receipts",
      "Stock and consumables across 10+ locations",
      "Doctor / chair schedules by branch",
      "Daily and monthly clinic performance reports",
    ],
    cta: "Discuss a Dental Care App",
    tone: "health" as const,
    featured: true,
    image: "/mad/mad-dental.jpg",
    imageAlt: "Modern dental clinic treatment room",
    mock: {
      app: "Galaxy Dental Care",
      line: "One system across Hyderabad",
      stat: "10",
      statLabel: "Branches",
      tags: ["Patients", "Billing", "Stock", "Reports"],
      rows: ["Jubilee Hills · Live", "Gachibowli · Live", "Madhapur · Live"],
    },
  },
  {
    id: "legal",
    num: "02",
    eyebrow: "Apps for Law Companies",
    title: "Case and practice apps for advocate firms and law companies",
    copy: "Through JusticeHome we work with one of the top advocate practices. We build apps for law companies and chambers that need case tracking, documents, internal notes, diaries, and team assignments without chasing files across desks.",
    points: [
      "Case / matter registration and status tracking",
      "Document upload, versions, and search",
      "Advocate assignments and workload views",
      "Senior diary, hearings, and reminders",
      "Internal notes and team communication",
      "Client-facing updates when you need them",
    ],
    cta: "Plan a Law Company App",
    tone: "legal" as const,
    featured: true,
    image: "/mad/mad-legal.jpg",
    imageAlt: "Advocate office desk with case files and laptop",
    mock: {
      app: "CaseBoard",
      line: "JusticeHome practice tools",
      stat: "Cases",
      statLabel: "Docs · Diary · Team",
      tags: ["Matters", "Hearings", "Notes"],
      rows: ["WP 2145 / 2026 · Open", "Diary · Tomorrow 11:00", "Docs · 18 filed"],
    },
  },
  {
    id: "healthcare",
    num: "03",
    eyebrow: "Healthcare Companies",
    title: "Healthcare apps for clinics, hospitals, and care teams",
    copy: "Below our dental and law focus, we also build healthcare applications for clinics, OPDs, and care organizations — patient onboarding through billing and reporting, with workflows staff can run every day on Android, iOS, or the web.",
    points: [
      "Patient registration and medical history",
      "Appointment booking and reminders",
      "Doctor schedules and consultation notes",
      "Billing, invoices, and payment tracking",
      "Inventory for medicines and consumables",
      "Department dashboards and reports",
    ],
    cta: "Discuss a Healthcare App",
    tone: "health" as const,
    featured: false,
    image: "/mad/mad-healthcare.jpg",
    imageAlt: "Modern healthcare clinic reception area",
    mock: {
      app: "CareFlow",
      line: "Clinic & care operations",
      stat: "OPD",
      statLabel: "Visits · Billing · Stock",
      tags: ["Patients", "Doctors", "Reports"],
      rows: ["Today’s visits · 42", "Pending bills · 7", "Pharmacy stock · OK"],
    },
  },
  {
    id: "commerce",
    num: "04",
    eyebrow: "Retail & Commerce",
    title: "Storefront and order apps that match how you sell",
    copy: "Catalogs, carts, payments, and order tracking shaped around your catalog and ops — whether you sell online, in-store, or both. Scoped so you launch an affordable first version and grow features later.",
    points: [
      "Product catalog and search",
      "Cart, checkout, and payments",
      "Order tracking and notifications",
      "Offers, coupons, and customer accounts",
      "Admin dashboard for inventory and sales",
    ],
    cta: "Scope a Commerce App",
    tone: "commerce" as const,
    featured: false,
    image: "/mad/mad-commerce.jpg",
    imageAlt: "Mobile devices showing ecommerce shopping app screens",
    mock: {
      app: "ShopFlow",
      line: "Catalog · Cart · Orders",
      stat: "24",
      statLabel: "Orders today",
      tags: ["Catalog", "Payments", "Track"],
      rows: ["New order · #1042", "Shipped · #1038", "Refund · 1 open"],
    },
  },
  {
    id: "startups",
    num: "05",
    eyebrow: "Startups & MVPs",
    title: "Launch-ready MVPs for founders who need to ship fast",
    copy: "Validate your idea with a focused first release — clear scope, modern UI, and a path to Android and iOS without burning months on unused features.",
    points: [
      "Idea-to-MVP discovery and prioritization",
      "Clickable prototypes before full build",
      "Auth, profiles, and core user flows",
      "Analytics-ready events for learning fast",
      "Store submission support for first launch",
    ],
    cta: "Plan Your MVP",
    tone: "startup" as const,
    featured: false,
    image: "/mad/mad-startup.jpg",
    imageAlt: "Startup workspace with app wireframes on monitors",
    mock: {
      app: "LaunchPad",
      line: "MVP · Validate · Iterate",
      stat: "MVP",
      statLabel: "Ship in weeks",
      tags: ["Prototype", "Build", "Launch"],
      rows: ["Week 1–2 · Discovery", "Week 3–6 · Build", "Week 7+ · Launch"],
    },
  },
  {
    id: "education",
    num: "06",
    eyebrow: "Education & EdTech",
    title: "Learning apps for institutes, tutors, and course brands",
    copy: "Course catalogs, student dashboards, live or recorded classes, quizzes, and payments — built so learners stay engaged and admins stay in control.",
    points: [
      "Course and batch management",
      "Student enrollment and progress tracking",
      "Live class or video lesson modules",
      "Quizzes, assignments, and certificates",
      "Fee collection and receipts",
    ],
    cta: "Discuss an EdTech App",
    tone: "edtech" as const,
    featured: false,
    image: "/mad/mad-education.jpg",
    imageAlt: "Learning desk with tablet for online courses",
    mock: {
      app: "LearnHub",
      line: "Courses · Students · Fees",
      stat: "Batches",
      statLabel: "Live · Recorded · Tests",
      tags: ["Courses", "Quizzes", "Payments"],
      rows: ["Active students · 320", "Next class · 6:30 PM", "Fees due · 14"],
    },
  },
  {
    id: "real-estate",
    num: "07",
    eyebrow: "Real Estate",
    title: "Property and site apps for brokers, builders, and teams",
    copy: "Listings, lead capture, site visits, and follow-ups in one place — so your sales team spends less time on spreadsheets and more time closing.",
    points: [
      "Property listings with photos and filters",
      "Lead capture and assignment",
      "Site-visit scheduling and notes",
      "Follow-up reminders for sales teams",
      "Builder / broker dashboards",
    ],
    cta: "Scope a Real Estate App",
    tone: "realty" as const,
    featured: false,
    image: "/mad/mad-realty.jpg",
    imageAlt: "Real estate architectural model and property listings tablet",
    mock: {
      app: "SiteLead",
      line: "Listings · Leads · Visits",
      stat: "Leads",
      statLabel: "Today · Pipeline",
      tags: ["Listings", "Visits", "CRM"],
      rows: ["New lead · Gachibowli 2BHK", "Visit · Tomorrow 4 PM", "Follow-up · 9 open"],
    },
  },
  {
    id: "logistics",
    num: "08",
    eyebrow: "Logistics & Field Ops",
    title: "Delivery and field apps for teams on the move",
    copy: "Assign jobs, track status, capture proofs, and keep customers updated — practical mobile tools for delivery, service, and field operations.",
    points: [
      "Job / order assignment to field staff",
      "Live status updates and ETAs",
      "Proof of delivery or service capture",
      "Route-friendly mobile workflows",
      "Ops dashboard for dispatchers",
    ],
    cta: "Discuss a Logistics App",
    tone: "logistics" as const,
    featured: false,
    image: "/mad/mad-logistics.jpg",
    imageAlt: "Field logistics tablet with delivery tracking map",
    mock: {
      app: "FieldTrack",
      line: "Dispatch · Track · Deliver",
      stat: "Jobs",
      statLabel: "In progress today",
      tags: ["Dispatch", "Tracking", "POD"],
      rows: ["Assigned · 18", "Out for delivery · 11", "Completed · 27"],
    },
  },
  {
    id: "business",
    num: "09",
    eyebrow: "Internal Business Apps",
    title: "Custom apps for operations, approvals, and teams",
    copy: "Replace scattered chats and spreadsheets with focused internal tools — bookings, approvals, attendance, inventory, and reporting your staff can actually use.",
    points: [
      "Role-based access for staff and managers",
      "Approvals and request workflows",
      "Attendance, tasks, or booking modules",
      "Internal inventory and asset tracking",
      "Simple dashboards for leadership",
    ],
    cta: "Map Your Business App",
    tone: "ops" as const,
    featured: false,
    image: "/mad/mad-business.jpg",
    imageAlt: "Office operations dashboard on a large monitor",
    mock: {
      app: "OpsPulse",
      line: "Tasks · Approvals · Reports",
      stat: "Ops",
      statLabel: "Internal · Secure",
      tags: ["Approvals", "Teams", "Reports"],
      rows: ["Pending approvals · 6", "Open tasks · 41", "Report · Ready"],
    },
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

function IndustryPanel({
  tone,
  image,
  imageAlt,
  mock,
}: {
  tone: (typeof industries)[number]["tone"];
  image: string;
  imageAlt: string;
  mock: (typeof industries)[number]["mock"];
}) {
  return (
    <div className={`mad-panel mad-panel-${tone}`}>
      <div className="mad-panel-media">
        <Image src={image} alt={imageAlt} fill sizes="(max-width: 900px) 100vw, 360px" />
      </div>
      <div className="mad-panel-body">
        <div className="mad-panel-top">
          <span>{mock.app}</span>
          <span className="mad-panel-live">Live</span>
        </div>
        <p className="mad-panel-line">{mock.line}</p>
        <div className="mad-panel-metric">
          <strong>{mock.stat}</strong>
          <span>{mock.statLabel}</span>
        </div>
        <ul className="mad-panel-tags">
          {mock.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <ul className="mad-panel-list">
          {mock.rows.map((row) => (
            <li key={row}>{row}</li>
          ))}
        </ul>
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
                We keep a minimal client list — and still deliver software solutions for one of
                Hyderabad&apos;s top dental clinics.
              </p>
              <p className="mad-hero-topline mad-hero-topline-soft">
                That clinic is Galaxy Dental Care (10 branches across Hyderabad). We also build
                apps for law companies through JusticeHome, with the same focused partnership model.
              </p>
            </div>

            <div className="mad-hero-highlights">
              <a href="#dental" className="mad-hero-highlight">
                <span className="mad-hero-highlight-label">Featured · Dental · Hyderabad</span>
                <strong>Galaxy Dental Care</strong>
                <span>
                  Minimal clients, high-trust work — software for one of Hyderabad&apos;s top dental
                  clinics, with 10 branches.
                </span>
              </a>
              <a href="#legal" className="mad-hero-highlight">
                <span className="mad-hero-highlight-label">Featured · Law companies</span>
                <strong>JusticeHome</strong>
                <span>
                  Apps for one of the top advocate practices — cases, documents, and diary in one
                  place.
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mad-section mad-intro" aria-labelledby="mad-intro-heading">
        <div className="mad-shell">
          <div className="mad-intro-head">
            <p className="mad-eyebrow">How we work</p>
            <h2 id="mad-intro-heading">Software shaped around how your business runs</h2>
            <p className="mad-intro-lead">
              We have <strong className="mad-text-gold">minimal clients</strong> by design — not a
              long roster. Even so, we provide software solutions for{" "}
              <strong className="mad-text-gold">one of Hyderabad&apos;s top dental clinics</strong>,
              Galaxy Dental Care, and for a leading advocate practice via JusticeHome. Further
              sections cover healthcare, commerce, startups, education, real estate, logistics, and
              internal business apps. Scoped delivery, regular demos, and an affordable path from
              discovery to launch.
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

          <div className="mad-partner-rail" aria-label="Featured partners">
            <a
              href="https://galaxydentalcare.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mad-partner-tile mad-partner-tile-dental"
            >
              <span className="mad-partner-kicker">Dental · 10 branches · Hyderabad</span>
              <strong>Galaxy Dental Care</strong>
              <span>
                Minimal client list — software solutions for one of Hyderabad&apos;s top dental
                clinics (10 branches).
              </span>
            </a>
            <a
              href="https://justicehome.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mad-partner-tile mad-partner-tile-dental"
            >
              <span className="mad-partner-kicker">Law companies · Advocates</span>
              <strong>JusticeHome</strong>
              <span>Practice tools for one of the top advocate workflows — cases to diary.</span>
            </a>
          </div>

          <div className="mad-intro-cta">
            <a href="#quote" className="mad-btn mad-btn-solid">
              Book a Discovery Call
            </a>
          </div>
        </div>
      </section>

      <section className="mad-section mad-industries" aria-label="Industries">
        {industries.map((item) => (
          <article
            key={item.id}
            id={item.id}
            className={`mad-strip${item.featured ? " mad-strip-featured" : ""}`}
            aria-labelledby={`mad-${item.id}-heading`}
          >
            <div className="mad-shell mad-strip-grid">
              <div className="mad-strip-index" aria-hidden="true">
                {item.num}
              </div>
              <div className="mad-strip-copy">
                <p className="mad-eyebrow">{item.eyebrow}</p>
                <h2 id={`mad-${item.id}-heading`}>{item.title}</h2>
                <p>{item.copy}</p>
                <ul className="mad-content-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a href="#quote" className="mad-btn mad-btn-line-dark">
                  {item.cta}
                </a>
              </div>
              <IndustryPanel
                tone={item.tone}
                image={item.image}
                imageAlt={item.imageAlt}
                mock={item.mock}
              />
            </div>
          </article>
        ))}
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
          {SITE_PHONE_DISPLAY}
        </a>
      </div>

      <p className="mad-seo-note">
        <Link href="/">Back to {SITE_NAME} home</Link>
      </p>
    </div>
  );
}
