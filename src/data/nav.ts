/** Flat primary menu — no dropdowns. Order matches page section flow. */
export const primaryNav = [
  { id: "process", label: "Process" },
  { id: "work", label: "Our Work" },
  { id: "services", label: "Services" },
  { id: "testimonials", label: "Testimonials" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

/** In-page anchors on MAD; homepage hashes everywhere else. */
export function primaryNavHref(pathname: string, sectionId: string) {
  if (pathname === "/mobile-application-development") {
    return `#${sectionId}`;
  }
  return `/#${sectionId}`;
}
