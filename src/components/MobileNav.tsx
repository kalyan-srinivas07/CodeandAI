"use client";

import { useEffect, useId, useState } from "react";
import GetFreeAppButton from "@/components/GetFreeAppButton";
import SectionNavLink from "@/components/SectionNavLink";
import { primaryNav } from "@/data/nav";
import { SITE_PHONE, SITE_PHONE_DISPLAY } from "@/lib/site";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center text-[#062a32]"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <div
        id={menuId}
        className={`landing-mobile-nav-panel fixed inset-x-0 z-40 overflow-hidden border-t border-black/10 bg-white transition-[max-height,opacity] duration-300 ease-out ${
          open ? "max-h-[100dvh] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex min-h-[70dvh] flex-col gap-1 px-5 py-6" aria-label="Mobile">
          {primaryNav.map((link) => (
            <SectionNavLink
              key={link.id}
              sectionId={link.id}
              className="py-3 text-lg font-medium tracking-tight text-[#062a32]"
              onNavigate={() => setOpen(false)}
            >
              {link.label}
            </SectionNavLink>
          ))}
          <a
            href={`tel:${SITE_PHONE}`}
            className="btn-call-today mt-6 w-full"
            onClick={() => setOpen(false)}
            aria-label={`Call ${SITE_PHONE_DISPLAY}`}
          >
            Call {SITE_PHONE_DISPLAY}
          </a>
          <GetFreeAppButton
            className="btn-learn-more mt-3 w-full"
            onClick={() => setOpen(false)}
          />
        </nav>
      </div>
    </div>
  );
}
