"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

const ConsultationPopup = dynamic(() => import("@/components/ConsultationPopup"), {
  ssr: false,
});

export default function ConsultationHost() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as Element | null)?.closest("[data-consultation-open]");
      if (!trigger) return;
      event.preventDefault();
      document.querySelectorAll("details.landing-mobile-nav[open]").forEach((menu) => {
        menu.removeAttribute("open");
      });
      setOpen(true);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!open) return null;

  return <ConsultationPopup onClose={close} />;
}