"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { consumeQueuedSectionScroll, scrollToSectionClean } from "@/data/nav";

function stripHashFromUrl() {
  if (!window.location.hash) return;
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
}

/** Scrolls to a queued section after route change, and strips any hash from the URL. */
export default function SectionScrollListener() {
  const pathname = usePathname();

  useEffect(() => {
    const hashId = window.location.hash.replace(/^#/, "");
    if (hashId) {
      stripHashFromUrl();
      requestAnimationFrame(() => scrollToSectionClean(hashId));
    }

    const queuedId = consumeQueuedSectionScroll();
    if (queuedId) {
      const timer = window.setTimeout(() => {
        scrollToSectionClean(queuedId);
      }, 80);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [pathname]);

  useEffect(() => {
    const onHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      stripHashFromUrl();
      if (hashId) {
        scrollToSectionClean(hashId);
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return null;
}
