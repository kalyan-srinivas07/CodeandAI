import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: {
    absolute: "About CodeAI Cloud | Mobile App Development in Hyderabad",
  },
  description:
    "CodeAI Cloud is a mobile app development company in Hyderabad building Android, iOS, cross-platform, and custom business software.",
  alternates: {
    canonical: "/about",
  },
};

const values = [
  {
    title: "Engineering excellence",
    copy: "Clean architecture, reliable delivery, and software teams can trust in production.",
  },
  {
    title: "Business outcomes",
    copy: "Every build is tied to real workflows — clinics, practices, and enterprise operations.",
  },
  {
    title: "Long-term partnership",
    copy: "From first release to continuous improvement, we stay with you after launch.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-[4.25rem]">
      <PageBanner
        tone="ink"
        eyebrow="Who we are"
        title="Mobile app development company in Hyderabad."
        copy="CodeAI Cloud helps businesses ship dependable digital products — Android, iOS, cross-platform apps, web platforms, and custom business systems."
        cta={{ href: "/contact", label: "Work with us" }}
        secondaryCta={{ href: "/services", label: "View services" }}
      />

      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="max-w-xl space-y-5 text-base leading-relaxed text-mist md:text-lg">
            <p>
              We focus on long-term value: clear consulting, strong engineering,
              and software that helps teams run clinics, practices, and everyday
              operations with less friction.
            </p>
            <p className="text-fog">
              From first release to continuous improvement — a partnership built
              to last after launch.
            </p>
          </div>

          <aside className="tcs-feature-panel !pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">
              What we deliver
            </p>
            <ul className="mt-5 space-y-3 text-sm text-mist md:text-base">
              <li>Android, iOS & cross-platform apps</li>
              <li>Web applications & admin platforms</li>
              <li>Custom business systems & integrations</li>
              <li>Ongoing development & support</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="band-soft border-y border-ink/8 px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="site-heading text-fog">
            How we work with clients
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((item, index) => (
              <li key={item.title} className="pillar-card-light">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2f6fed]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="site-heading-sm mt-3 text-fog">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{item.copy}</p>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn-learn-more mt-10 inline-flex">
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
