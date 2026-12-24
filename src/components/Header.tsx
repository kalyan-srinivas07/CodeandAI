"use client";

import Link from "next/link";
import GetFreeAppButton from "@/components/GetFreeAppButton";
import MobileNav from "@/components/MobileNav";
import SectionNavLink from "@/components/SectionNavLink";
import { primaryNav } from "@/data/nav";
import { SITE_PHONE, SITE_PHONE_DISPLAY } from "@/lib/site";

export default function Header() {
  return (
    <header className="landing-header fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white shadow-[0_10px_36px_rgba(4,28,34,0.06)]">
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
            <SectionNavLink key={link.id} sectionId={link.id} className="landing-nav-link">
              {link.label}
            </SectionNavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:${SITE_PHONE}`}
            className="btn-call-today landing-header-call !px-3.5 !py-2 text-[12px] lg:!px-4 lg:text-[13px]"
            aria-label={`Call ${SITE_PHONE_DISPLAY}`}
          >
            <span className="landing-header-call-full">Call {SITE_PHONE_DISPLAY}</span>
            <span className="landing-header-call-short">Call</span>
          </a>
          <GetFreeAppButton className="btn-learn-more landing-header-consult !px-3.5 !py-2 text-[12px] lg:!px-4 lg:text-[13px]" />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
