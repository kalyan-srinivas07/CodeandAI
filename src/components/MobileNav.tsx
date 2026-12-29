import GetFreeAppButton from "@/components/GetFreeAppButton";
import SectionAnchor from "@/components/SectionAnchor";
import { primaryNav } from "@/data/nav";
import { SITE_PHONE, SITE_PHONE_DISPLAY } from "@/lib/site";

export default function MobileNav() {
  return (
    <details className="landing-mobile-nav xl:hidden">
      <summary
        className="landing-mobile-nav-trigger flex h-11 w-11 cursor-pointer items-center justify-center text-[#062a32]"
        aria-label="Open menu"
      >
        <svg
          className="h-6 w-6 landing-mobile-nav-icon-open"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.75}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg
          className="h-6 w-6 landing-mobile-nav-icon-close"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.75}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </summary>

      <div className="landing-mobile-nav-panel fixed inset-x-0 z-40 overflow-hidden border-t border-black/10 bg-white">
        <nav className="flex min-h-[70dvh] flex-col gap-1 px-5 py-6" aria-label="Mobile">
          {primaryNav.map((link) => (
            <SectionAnchor
              key={link.id}
              sectionId={link.id}
              className="py-3 text-lg font-medium tracking-tight text-[#062a32]"
            >
              {link.label}
            </SectionAnchor>
          ))}
          <a
            href={`tel:${SITE_PHONE}`}
            className="btn-call-today mt-6 w-full"
            aria-label={`Call ${SITE_PHONE_DISPLAY}`}
          >
            Call {SITE_PHONE_DISPLAY}
          </a>
          <GetFreeAppButton className="btn-learn-more mt-3 w-full" />
        </nav>
      </div>
    </details>
  );
}