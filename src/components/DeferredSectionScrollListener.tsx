"use client";

import dynamic from "next/dynamic";

const SectionScrollListener = dynamic(() => import("@/components/SectionScrollListener"), {
  ssr: false,
});

export default function DeferredSectionScrollListener() {
  return <SectionScrollListener />;
}