"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  primaryNavTargetPath,
  queueSectionScroll,
  scrollToSectionClean,
} from "@/data/nav";

export default function SectionNavLink({
  sectionId,
  className,
  children,
  onNavigate,
}: {
  sectionId: string;
  className?: string;
  children: React.ReactNode;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const targetPath = primaryNavTargetPath(pathname);
  const onSamePage = pathname === targetPath;

  return (
    <a
      href={targetPath}
      className={className}
      onClick={(event) => {
        // Keep the address bar hash-free — never navigate to #section.
        event.preventDefault();
        onNavigate?.();

        if (onSamePage) {
          scrollToSectionClean(sectionId);
          return;
        }

        queueSectionScroll(sectionId);
        router.push(targetPath);
      }}
    >
      {children}
    </a>
  );
}
