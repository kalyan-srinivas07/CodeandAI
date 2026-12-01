"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileNav from "@/components/MobileNav";
import { useConsultation } from "@/components/ConsultationProvider";
import { primaryNav, primaryNavHref } from "@/data/nav";
import { SITE_PHONE, SITE_PHONE_DISPLAY } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const { openConsultation } = useConsultation();

  return (
    <header className="landing-header fixed inset-x-0 top-0 z-50 border-b border-[#9fd4cb]/55 bg-[#eaf7f4]/92 shadow-[0_10px_36px_rgba(4,28,34,0.08)] backdrop-blur-md">
      <div className="india-flag-band" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3.5 md:px-8">
        <Link href="/" className="landing-brand shrink-0" aria-label="CodeAI Cloud home">
          <span className="landing-brand-mark" aria-hidden="true" />
          <span>
            CodeAI <strong>Cloud</strong>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {primaryNav.map((link) => (
            <Link
              key={link.id}
              href={primaryNavHref(pathname, link.id)}
              className="landing-nav-link"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={`tel:${SITE_PHONE}`}
            className="btn-call-today !px-3.5 !py-2 text-[12px] lg:!px-4 lg:text-[13px]"
            aria-label={`Call ${SITE_PHONE_DISPLAY}`}
          >
            Call
          </a>
          <button
            type="button"
            className="btn-learn-more !px-3.5 !py-2 text-[12px] lg:!px-4 lg:text-[13px]"
            onClick={openConsultation}
          >
            Get Free Consultation
          </button>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
