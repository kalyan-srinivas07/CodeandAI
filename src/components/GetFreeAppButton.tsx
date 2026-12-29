import type { ReactNode } from "react";

export default function GetFreeAppButton({
  className,
  children = "Get Free Consultation",
}: {
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button type="button" className={className} data-consultation-open>
      {children}
    </button>
  );
}