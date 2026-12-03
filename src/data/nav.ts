/** Flat primary menu — no dropdowns. Order matches page section flow. */
export const primaryNav = [
  { id: "services", label: "Services" },
  { id: "work", label: "Our Work" },
  { id: "process", label: "Process" },
  { id: "testimonials", label: "Testimonials" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

export const PENDING_SECTION_KEY = "cac-scroll-section";

/** Page that owns the primary nav sections for the current route. */
export function primaryNavTargetPath(pathname: string) {
  if (pathname === "/mobile-application-development") {
    return "/mobile-application-development";
  }
  return "/";
}

/** Path only — never includes a hash fragment. */
export function primaryNavHref(pathname: string, _sectionId?: string) {
  return primaryNavTargetPath(pathname);
}

export function scrollToSectionClean(sectionId: string) {
  const clean = `${window.location.pathname}${window.location.search}`;
  if (window.location.hash) {
    window.history.replaceState(null, "", clean);
  }

  const el = document.getElementById(sectionId);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", clean);
  return true;
}

export function queueSectionScroll(sectionId: string) {
  try {
    sessionStorage.setItem(PENDING_SECTION_KEY, sectionId);
  } catch {
    // ignore storage failures
  }
}

export function consumeQueuedSectionScroll() {
  try {
    const sectionId = sessionStorage.getItem(PENDING_SECTION_KEY);
    if (!sectionId) return null;
    sessionStorage.removeItem(PENDING_SECTION_KEY);
    return sectionId;
  } catch {
    return null;
  }
}
