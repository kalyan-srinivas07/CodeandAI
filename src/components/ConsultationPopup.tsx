"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

const MadInquiryForm = dynamic(() => import("@/components/MadInquiryForm"), {
  loading: () => (
    <p className="mad-form" style={{ padding: "1.5rem", textAlign: "center" }}>
      Loading form…
    </p>
  ),
});

export default function ConsultationPopup({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div className="consultation-popup" role="presentation">
      <button
        type="button"
        className="consultation-popup-backdrop"
        aria-label="Close consultation form"
        onClick={onClose}
      />
      <div
        className="consultation-popup-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="consultation-popup-toolbar">
          <button type="button" className="consultation-popup-close" onClick={onClose}>
            Close
          </button>
        </div>
        <div id={titleId}>
          <MadInquiryForm formId="consultation-quote" leadLocation="popup" />
        </div>
      </div>
    </div>,
    document.body,
  );
}