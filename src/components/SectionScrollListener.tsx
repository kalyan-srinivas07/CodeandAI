"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { consumeQueuedSectionScroll, scrollToSectionClean } from "@/data/nav";

/** Scrolls to a queued section after route change, and strips any hash from the URL. */
export default function SectionScrollListener() {
  const pathname = usePathname();

  useEffect(() => {
    const hashId = window.location.hash.replace(/^#/, "");
    if (hashId) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
      requestAnimationFrame(() => scrollToSectionClean(hashId));
      return;
    }

    const queuedId = consumeQueuedSectionScroll();
    if (!queuedId) return;

    const timer = window.setTimeout(() => {
      scrollToSectionClean(queuedId);
    }, 50);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
