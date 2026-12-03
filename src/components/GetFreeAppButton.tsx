"use client";

import { useConsultation } from "@/components/ConsultationProvider";

export default function GetFreeAppButton({
  className,
  children = "Get Free Consultation",
  onClick,
}: {
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}) {
  const { openConsultation } = useConsultation();

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        openConsultation();
      }}
    >
      {children}
    </button>
  );
}
