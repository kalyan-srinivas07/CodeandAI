import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Contact CodeAI Cloud for App Development",
  },
  description:
    "Contact CodeAI Cloud in Hyderabad for Android, iOS, cross-platform, and custom business app development — free consultation available.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
