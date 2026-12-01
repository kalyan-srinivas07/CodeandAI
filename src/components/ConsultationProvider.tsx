"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import LandingInquiryForm from "@/components/LandingInquiryForm";

type ConsultationContextValue = {
  openConsultation: () => void;
  closeConsultation: () => void;
};

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export function useConsultation() {
  const context = useContext(ConsultationContext);
  if (!context) {
    throw new Error("useConsultation must be used within ConsultationProvider");
  }
  return context;
}

function ConsultationPopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const titleId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  if (!mounted || !open) return null;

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
        <div className="consultation-popup-head">
          <div>
            <p className="consultation-popup-kicker">Consultation</p>
            <h3 id={titleId}>Get Free Consultation</h3>
          </div>
          <button type="button" className="consultation-popup-close" onClick={onClose}>
            Close
          </button>
        </div>
        <p className="consultation-popup-copy">
          Fill in the form below and we&apos;ll get back with clear next steps for your app.
        </p>
        <LandingInquiryForm />
      </div>
    </div>,
    document.body,
  );
}

export default function ConsultationProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openConsultation = useCallback(() => setOpen(true), []);
  const closeConsultation = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ openConsultation, closeConsultation }),
    [openConsultation, closeConsultation],
  );

  return (
    <ConsultationContext.Provider value={value}>
      {children}
      <ConsultationPopup open={open} onClose={closeConsultation} />
    </ConsultationContext.Provider>
  );
}
