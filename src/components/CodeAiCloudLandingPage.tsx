import Image from "next/image";
import IndustryList from "@/components/IndustryList";
import LandingInquiryFormLazy from "@/components/LandingInquiryFormLazy";
import LandingFaq from "@/components/LandingFaq";
import { landingFaqs } from "@/data/landing-faqs";
import {
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_DISPLAY,
  SITE_COUNTRY,
  SITE_URL,
} from "@/lib/site";

const approachPoints = [
  {
    title: "Architecture Built to Grow",
    copy: "We design clean, modular foundations so your app can add users, features, and integrations without expensive rewrites later.",
  },
  {
    title: "Modern Tech, Practical Choices",
    copy: "We pick proven mobile, web, API, and cloud tools that fit your product — not a trend list — so delivery stays fast and maintainable.",
  },
  {
    title: "Clear Ownership Every Step",
    copy: "You get regular demos, honest timelines, and a dedicated team that stays accountable from kickoff through launch and support.",
  },
];

const valueCards = [
  {
    title: "Custom Solutions",
    copy: "Tailored mobile app development shaped around your workflows, users, and business goals.",
  },
  {
    title: "Affordable Applications",
    copy: "Clear pricing and scoped delivery so you get an affordable mobile application without cutting quality.",
  },
  {
    title: "Modern Technologies",
    copy: "Built with current frameworks and cloud services so your product stays fast and maintainable.",
  },
  {
    title: "Scalable Architecture",
    copy: "Future-ready foundations that grow with new features, users, and integrations.",
  },
];

const services = [
  {
    title: "Android App Development",
    copy: "Native and hybrid Android apps engineered for performance, security, and Play Store readiness.",
  },
  {
    title: "iOS App Development",
    copy: "Premium experiences for iPhone and iPad with polished interfaces and store-ready release support.",
  },
  {
    title: "Cross-Platform App Development",
    copy: "Build once and run across platforms with Flutter or React Native when shared delivery fits.",
  },
  {
    title: "UI/UX Design",
    copy: "User-centric flows and visually clear interfaces that make complex products easy to use.",
  },
  {
    title: "Custom Business Applications",
    copy: "Internal operations, workflow systems, and customer platforms built for real teams.",
  },
  {
    title: "App Maintenance & Support",
    copy: "Updates, monitoring, and ongoing improvements that keep your app secure and reliable.",
  },
];

const keyFeatures = [
  {
    title: "Custom App Development",
    copy: "Get tailor-made mobile applications designed around your unique business needs and goals.",
  },
  {
    title: "User-Friendly UI/UX Design",
    copy: "Deliver a smooth, intuitive, and engaging experience that keeps users coming back.",
  },
  {
    title: "Secure & Reliable Solutions",
    copy: "Protect user data with secure development practices and dependable app performance.",
  },
  {
    title: "Cross-Platform Compatibility",
    copy: "Reach more users with apps designed to work seamlessly across supported devices and platforms.",
  },
  {
    title: "Scalable & High-Performance Apps",
    copy: "Build applications that perform efficiently and grow alongside your business.",
  },
  {
    title: "Ongoing Support & Maintenance",
    copy: "Keep your app updated, secure, and running smoothly with continuous improvements and support.",
  },
];

const processSteps = [
  { step: "01", title: "Discovery & Planning", copy: "Clarify goals, users, scope, and success metrics." },
  { step: "02", title: "UI/UX Design", copy: "Wireframes, prototypes, and visual systems ready to build." },
  { step: "03", title: "App Development", copy: "Clean architecture, APIs, and feature delivery in sprints." },
  { step: "04", title: "Testing & QA", copy: "Functional, device, and release checks before launch." },
  { step: "05", title: "Launch", copy: "Store submission, rollout support, and go-live readiness." },
  { step: "06", title: "Support & Improvements", copy: "Iterate with analytics, feedback, and roadmap updates." },
];

const work = [
  {
    name: "Galaxy Dental Care",
    status: "Live · Multi-branch",
    description:
      "Clinic management software for one of Hyderabad’s top dental networks — helping teams run patients, appointments, treatment plans, billing, inventory, and reporting across 10 branches from a shared production system.",
    services: [
      "Custom business application",
      "Multi-branch clinic workflows",
      "Billing & inventory modules",
      "Reporting dashboards",
      "Ongoing support",
    ],
    outcomes: [
      "10 branches connected on one system",
      "Day-to-day clinic operations in one place",
      "Branch-level visibility for leadership",
    ],
  },
  {
    name: "JusticeHome",
    status: "Live · Practice tools",
    description:
      "Advocate practice software built for a leading legal team — bringing case tracking, documents, internal notes, senior diary, and assignments into a clear workflow instead of scattered files and chats.",
    services: [
      "Custom legal practice application",
      "Case & matter tracking",
      "Document management",
      "Diary & hearing reminders",
      "Team assignment views",
    ],
    outcomes: [
      "Clearer case and document visibility",
      "Senior diary and hearings in one flow",
      "Less time chasing files across desks",
    ],
  },
];

const techGroups = [
  {
    title: "Mobile Development",
    items: ["Flutter", "React Native", "Kotlin", "Swift"],
  },
  {
    title: "Frontend & Backend",
    items: ["Next.js", "Node.js", "React", "PostgreSQL"],
  },
  {
    title: "Cloud & Infrastructure",
    items: ["AWS", "Google Cloud", "Firebase", "Docker"],
  },
  {
    title: "APIs & Integrations",
    items: ["REST & GraphQL", "Payment Gateways", "Maps & SMS", "Third-party APIs"],
  },
];

const testimonials = [
  {
    quote:
      "Our clinic management system changed how we run day to day — patients, billing, inventory, and reports in one place. The team understood dental operations and delivered software we actually use.",
    name: "Clinic Leadership",
    role: "Galaxy Dental Care",
    icon: "dental" as const,
  },
  {
    quote:
      "JusticeHome gave our advocates a clear way to manage cases, documents, internal communication, and the senior diary. We can see assignments and events without chasing files across desks.",
    name: "Practice Team",
    role: "JusticeHome",
    icon: "justice" as const,
  },
  {
    quote:
      "CodeAI Cloud helped us turn a messy idea into a focused first release. The scope stayed clear, demos were regular, and the app felt ready for real users instead of endless redesigns.",
    name: "Founding Team",
    role: "Startup MVP Engagement",
    icon: "rocket" as const,
  },
];

const heroChecks = [
  "Custom Android & iOS Applications",
  "Affordable Mobile Applications",
  "UI/UX Design",
  "Scalable App Architecture",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      email: SITE_EMAIL,
      telephone: SITE_PHONE,
      address: {
        "@type": "PostalAddress",
        addressCountry: SITE_COUNTRY,
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      telephone: SITE_PHONE,
      email: SITE_EMAIL,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressCountry: SITE_COUNTRY,
      },
      description:
        "Mobile app development specializing in Android, iOS, cross-platform, UI/UX, and business applications.",
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: landingFaqs.map((item) => ({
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

export default function CodeAiCloudLandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="landing-hero">
        <div className="landing-shell landing-hero-grid">
          <div>
            <p className="landing-kicker">CodeAI Cloud</p>
            <h1>
              <span className="landing-hero-line">Mobile App Development</span>
            </h1>
            <p className="landing-lead">
              Transform your business ideas into powerful, affordable mobile applications with
              custom app design and development solutions tailored to your business goals.
            </p>
            <ul className="landing-checks">
              {heroChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="landing-cta-row">
              <a href={`tel:${SITE_PHONE}`} className="btn-call-today">
                Call Us Now
              </a>
            </div>
          </div>

          <div className="landing-hero-panel" aria-hidden="true">
            <div className="landing-phone landing-phone-one">
              <div className="landing-phone-screen landing-phone-health">
                <p className="landing-phone-app">Healthcare App</p>
                <p className="landing-phone-title">Today&apos;s visits</p>
                <div className="landing-phone-stat">
                  <strong>12</strong>
                  <span>Appointments</span>
                </div>
                <div className="landing-phone-card">
                  <span />
                  <span className="short" />
                </div>
                <div className="landing-phone-card">
                  <span />
                  <span className="short" />
                </div>
                <div className="landing-phone-pill-row">
                  <b />
                  <b />
                  <b />
                </div>
                <div className="landing-phone-row">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="landing-phone-footer-line" />
              </div>
            </div>
            <div className="landing-phone landing-phone-two">
              <div className="landing-phone-screen landing-phone-commerce">
                <p className="landing-phone-app">Ecommerce App</p>
                <p className="landing-phone-title">Shop &amp; orders</p>
                <div className="landing-phone-stat landing-phone-stat-dark">
                  <strong>24</strong>
                  <span>Orders today</span>
                </div>
                <div className="landing-phone-card landing-phone-card-dark">
                  <span />
                  <span className="short" />
                </div>
                <div className="landing-phone-card landing-phone-card-dark">
                  <span />
                  <span className="short" />
                </div>
                <div className="landing-phone-pill-row landing-phone-pill-row-dark">
                  <b />
                  <b />
                  <b />
                </div>
                <div className="landing-phone-row landing-phone-row-dark">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="landing-phone-footer-line landing-phone-footer-line-dark" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value cards */}
      <section className="landing-section landing-section-alt" aria-labelledby="why-heading">
        <div className="landing-shell">
          <div className="landing-section-head landing-section-head-wide">
            <p className="landing-kicker">Why CodeAI Cloud</p>
            <h2 id="why-heading" className="landing-heading-oneline landing-heading-oneline-light">
              Built for businesses that need software that ships.
            </h2>
          </div>
          <ul className="landing-value-grid">
            {valueCards.map((card) => (
              <li key={card.title} className="landing-value-card">
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="landing-section landing-section-muted scroll-mt-24">
        <div className="landing-shell">
          <div className="landing-section-head landing-section-head-wide">
            <p className="landing-kicker landing-kicker-bold">Services</p>
            <h2 className="landing-heading-oneline">
              Cutting-edge mobile app services to power up your business.
            </h2>
          </div>
          <ul className="landing-service-grid">
            {services.map((service) => (
              <li key={service.title} className="landing-service-card">
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our Approach */}
      <section className="landing-focus" aria-labelledby="approach-heading">
        <div className="landing-shell">
          <div className="landing-focus-head">
            <p className="landing-kicker landing-kicker-on-dark landing-kicker-bold">Our Approach</p>
            <h2 id="approach-heading" className="landing-heading-oneline-light">
              Focused craft. Faster delivery.
              <br />
              Software that creates real business value.
            </h2>
          </div>
          <div className="landing-focus-layout">
            <div>
              <p className="landing-focus-lead">
                We combine sharp product thinking with practical engineering — so your mobile app is
                not just beautiful on day one, but reliable, affordable, and ready to grow with your
                business.
              </p>
              <ul className="landing-focus-grid">
                {approachPoints.map((point) => (
                  <li key={point.title}>
                    <strong>{point.title}</strong>
                    <span>{point.copy}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="landing-focus-visual">
              <figure className="landing-focus-photo">
                <Image
                  src="/landing-approach-app-dev.jpg"
                  alt="Laptop and smartphone showing a mobile app development workspace"
                  fill
                  sizes="(max-width: 900px) 100vw, 480px"
                  className="landing-focus-photo-image"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features — section 5 */}
      <section id="features" className="landing-section landing-features scroll-mt-24" aria-labelledby="features-heading">
        <div className="landing-shell">
          <div className="landing-section-head landing-section-head-wide">
            <p className="landing-kicker landing-kicker-bold">Our Key Features</p>
            <h2 id="features-heading" className="landing-heading-oneline">
              Why Choose Our App Development Services?
            </h2>
            <p className="landing-lead">
              We build powerful, user-friendly, and scalable mobile applications tailored to your
              business goals. Our team combines innovative technology, intuitive design, and reliable
              support to turn your app idea into a successful digital solution.
            </p>
          </div>
          <ul className="landing-features-grid">
            {keyFeatures.map((feature, index) => (
              <li key={feature.title} className="landing-feature-card">
                <span className="landing-feature-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="landing-section landing-section-alt scroll-mt-24">
        <div className="landing-shell">
          <div className="landing-section-head landing-section-head-wide">
            <p className="landing-kicker landing-kicker-process">Process</p>
            <h2 className="landing-heading-oneline landing-heading-oneline-light">
              Idea to App Store launch in six structured steps.
            </h2>
            <p className="landing-lead landing-process-lead">
              We run every project with <strong>Agile methodology</strong> — short sprints, clear
              milestones, and regular demos — so you always know what is shipping next. From discovery
              to store launch, each step is designed to reduce risk, keep quality high, and move your
              app idea forward with confidence.
            </p>
          </div>
          <ol className="landing-process-grid">
            {processSteps.map((item) => (
              <li key={item.step}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Our Work */}
      <section id="work" className="landing-section landing-section-muted scroll-mt-24" aria-labelledby="work-heading">
        <div className="landing-shell">
          <div className="landing-section-head">
            <h2 id="work-heading">Our Work</h2>
            <p className="landing-lead landing-work-lead">
              Real production systems for clinics and legal teams — designed, built, and supported
              with the same focused partnership model we bring to every engagement.
            </p>
          </div>
          <ul className="landing-work-grid">
            {work.map((item) => (
              <li key={item.name} className="landing-work-card">
                <div className="landing-work-card-top">
                  <h3>{item.name}</h3>
                  <span className="landing-work-status">{item.status}</span>
                </div>
                <p className="landing-work-description">{item.description}</p>
                <div className="landing-work-meta">
                  <div>
                    <p className="landing-work-meta-label">Services provided</p>
                    <ul className="landing-work-tags">
                      {item.services.map((service) => (
                        <li key={service}>{service}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="landing-work-meta-label">Key outcomes</p>
                    <ul className="landing-work-outcomes">
                      {item.outcomes.map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Client Testimonials */}
      <section
        id="testimonials"
        className="landing-section landing-section-alt scroll-mt-24"
        aria-labelledby="testimonials-heading"
      >
        <div className="landing-shell">
          <div className="landing-section-head">
            <h2 id="testimonials-heading" className="landing-heading-oneline-light">
              Client Testimonials
            </h2>
            <p className="landing-lead landing-testimonials-lead">
              Honest feedback from partners who use the software every day — clinics, legal teams,
              and founders who needed a clear path from idea to launch.
            </p>
          </div>
          <ul className="landing-testimonial-grid">
            {testimonials.map((item) => (
              <li key={item.role} className="landing-testimonial-card">
                <span className="landing-testimonial-icon" aria-hidden="true">
                  {item.icon === "dental" ? (
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M8.4 3.2c1.2 0 2.2.5 3.6 1.1 1.4-.6 2.4-1.1 3.6-1.1 2.8 0 4.7 2.4 4.7 5.5 0 2.2-.9 4.3-2 6.4-1.2 2.2-1.8 5.7-3.6 5.7-1 0-1.3-.9-1.6-2.6l-.3-1.8c-.1-.7-.4-1.1-.8-1.1s-.7.4-.8 1.1l-.3 1.8c-.3 1.7-.6 2.6-1.6 2.6-1.8 0-2.4-3.5-3.6-5.7-1.1-2.1-2-4.2-2-6.4 0-3.1 1.9-5.5 4.7-5.5Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : item.icon === "justice" ? (
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M12 4 5 7h14l-7-3ZM7 9v2.5M17 9v2.5M4 19h16M8 11.5l-2.5 4h5l-2.5-4ZM16 11.5l-2.5 4h5l-2.5-4ZM12 7v10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M5 19 13.5 4.5 15 10l5 1.5L11.5 20.5 10 15 5 19Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
                <footer>
                  <p className="landing-testimonial-name">{item.name}</p>
                  <p className="landing-testimonial-role">{item.role}</p>
                </footer>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tech stack */}
      <section className="landing-section">
        <div className="landing-shell">
          <div className="landing-section-head landing-section-head-wide">
            <p className="landing-kicker landing-kicker-bold">Technology</p>
            <h2 className="landing-heading-oneline">
              Modern stack for mobile, web, and cloud products.
            </h2>
          </div>
          <ul className="landing-tech-grid">
            {techGroups.map((group) => (
              <li key={group.title}>
                <h3>{group.title}</h3>
                <div className="landing-tech-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="landing-section landing-section-alt scroll-mt-24">
        <div className="landing-shell">
          <div className="landing-section-head landing-section-head-wide">
            <p className="landing-kicker landing-kicker-bold">Industries</p>
            <h2 className="landing-heading-oneline landing-heading-oneline-light">
              Built for teams across growing verticals.
            </h2>
          </div>
          <IndustryList />
        </div>
      </section>

      {/* Contact / Inquiry */}
      <section id="contact" className="landing-contact scroll-mt-24">
        <div className="landing-shell landing-contact-grid">
          <div>
            <p className="landing-kicker landing-kicker-on-dark">Inquiry</p>
            <h2>Have an App Idea? Let&apos;s Build It Together.</h2>
            <p>
              Share your requirements and we&apos;ll help you plan an affordable application —
              Android, iOS, or cross-platform — built for your business.
            </p>
            <div className="landing-contact-meta">
              <a href={`tel:${SITE_PHONE}`}>{SITE_PHONE_DISPLAY}</a>
              <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
            </div>
          </div>
          <div className="landing-contact-form-wrap">
            <h3 className="landing-contact-form-title">Get Free Consultation</h3>
            <p className="landing-contact-form-copy">
              Fill in the form below and we&apos;ll get back with clear next steps for your app.
            </p>
            <LandingInquiryFormLazy />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="landing-section landing-faq-section scroll-mt-24" aria-labelledby="faq-heading">
        <div className="landing-shell">
          <LandingFaq />
        </div>
      </section>

      {/* Final CTA */}
      <section className="landing-final-cta">
        <div className="landing-shell">
          <h2>Ready to Build Your Mobile Application?</h2>
          <p>
            Get a free consultation and a clear path to an affordable mobile application —
            from idea to launch.
          </p>
          <div className="landing-cta-row">
            <a href={`tel:${SITE_PHONE}`} className="btn-call-today">
              Call Us Now
            </a>
          </div>
        </div>
      </section>

    </>
  );
}
