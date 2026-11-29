import type { Metadata } from "next";
import MobileAppDevLandingPage from "@/components/MobileAppDevLandingPage";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Mobile Application Development";
const description =
  "Build high-performance Android and iOS apps with CodeAI Cloud — custom mobile application development from idea to launch.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/mobile-application-development`,
  },
  openGraph: {
    url: `${SITE_URL}/mobile-application-development`,
    title: `${title} · ${SITE_NAME}`,
    description,
  },
};

export default function MobileApplicationDevelopmentPage() {
  return <MobileAppDevLandingPage />;
}
