import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Mobile App Development Services in Hyderabad",
  description:
    "CodeAI Cloud services — Android, iOS, cross-platform, web applications, and custom business software for teams in Hyderabad.",
  alternates: {
    canonical: "/services",
  },
};

const services = [
  {
    id: "web",
    title: "Web applications",
    body: "Custom web platforms for customers, partners, and internal teams — designed to perform and scale.",
    points: [
      "Business portals & dashboards",
      "Customer-facing web products",
      "APIs, auth, and integrations",
    ],
  },
  {
    id: "android",
    title: "Android app development",
    body: "Android apps for consumers and field teams — engineered for clarity, reliability, and Play Store readiness.",
    points: [
      "Native-feeling mobile UX",
      "Offline-friendly workflows",
      "Play Store launch support",
    ],
  },
  {
    id: "iphone",
    title: "iOS app development",
    body: "iPhone and iPad apps with polished interfaces and a clear path from prototype to App Store — including enterprise distribution.",
    points: [
      "iPhone-first product design",
      "Secure account & data flows",
      "App Store & enterprise rollout",
    ],
  },
  {
    id: "enterprise",
    title: "Custom business applications",
    body: "Internal and customer-facing systems for operations, automation, and growth — shaped to real team workflows.",
    points: [
      "Custom business software",
      "Workflow & operations systems",
      "Integrations, security & support",
    ],
  },
  {
    id: "digital",
    title: "Cross-platform & product support",
    body: "From a focused MVP to a multi-product roadmap — Flutter/React Native builds, modernization, and ongoing support.",
    points: [
      "Cross-platform mobile delivery",
      "Product strategy & UX",
      "Ongoing development & support",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-[4.25rem]">
      <PageBanner
        tone="navy"
        eyebrow="What we do"
        title="Mobile app and software development services."
        copy="Android, iOS, cross-platform, web applications, and custom business systems — built for clear scope and production delivery in Hyderabad."
        cta={{ href: "/contact", label: "Get a consultation" }}
        secondaryCta={{ href: "/clients", label: "Customer stories" }}
      />

      <section className="pb-24 pt-16 md:pb-32 md:pt-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className="service-feature-card scroll-mt-28"
              >
                <span className="font-mono text-xs tracking-[0.16em] text-[#2f6fed]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="site-heading-sm mt-3 text-fog">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">{service.body}</p>
                <ul className="mt-5 space-y-2 border-t border-ink/10 pt-5 text-sm text-mute">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-[#2f6fed]" aria-hidden="true">
                        →
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              Discuss your solution
            </Link>
            <Link href="/clients" className="btn-ghost">
              See client work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
