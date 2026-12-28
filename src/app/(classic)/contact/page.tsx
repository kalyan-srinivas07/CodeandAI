"use client";

import Link from "next/link";
import GetFreeAppButton from "@/components/GetFreeAppButton";
import { SITE_ADDRESS, SITE_EMAIL, SITE_PHONE, SITE_PHONE_DISPLAY } from "@/lib/site";

const MAIL_TO = SITE_EMAIL;

export default function ContactPage() {
  return (
    <div className="pt-[4.25rem]">
      <section className="contact-split">
        <div className="contact-split-panel">
          <div className="contact-split-grid" aria-hidden="true" />
          <div className="relative z-10 mx-auto flex h-full max-w-xl flex-col justify-center px-5 py-16 md:px-10 md:py-24">
            <p className="page-banner-eyebrow">Contact</p>
            <h1 className="site-heading mt-4 text-white">
              Contact CodeAI Cloud for app development.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/75 md:text-lg">
              Share your Android, iOS, cross-platform, or custom business app idea. We typically
              reply within two business days with clear next steps.
            </p>

            <div className="mt-10 space-y-6 border-t border-white/15 pt-8">
              <p>
                <span className="text-base text-white md:text-lg">
                  phone no:{" "}
                  <a href={`tel:${SITE_PHONE}`} className="link-underline">
                    {SITE_PHONE_DISPLAY}
                  </a>
                </span>
              </p>
              <p>
                <span className="text-base text-white md:text-lg">
                  Mail:{" "}
                  <a href={`mailto:${MAIL_TO}`} className="link-underline break-all">
                    {MAIL_TO}
                  </a>
                </span>
              </p>
              <p>
                <span className="block text-base text-white md:text-lg">Location Address:</span>
                <span className="mt-2 inline-block max-w-md text-base leading-relaxed text-white md:text-lg">
                  {SITE_ADDRESS}
                </span>
              </p>
            </div>

            <Link href="/services" className="btn-learn-more mt-10 inline-flex w-fit">
              Learn more
            </Link>
          </div>
        </div>

        <div className="contact-split-form">
          <div className="form-panel !border-0 !bg-transparent !p-0 !shadow-none">
            <div className="flex min-h-[360px] flex-col justify-center">
              <p className="eyebrow">Inquiry</p>
              <h2 className="site-heading mt-3 text-fog">Get Free App</h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-mist">
                Open the inquiry form to share your project brief. We use one form sitewide so your
                request reaches the team quickly.
              </p>
              <GetFreeAppButton className="btn-learn-more mt-8 w-fit" />
              <a
                href={`tel:${SITE_PHONE}`}
                className="mt-4 text-sm font-medium text-mist underline-offset-4 hover:underline"
              >
                Or call {SITE_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
