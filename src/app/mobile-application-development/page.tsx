import type { Metadata } from "next";
import MobileAppDevLandingPage from "@/components/MobileAppDevLandingPage";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Mobile Application Development";
const description =
  "Healthcare apps, dental care clinic software (including Galaxy Dental Care — 10 branches in Hyderabad), and apps for law companies — custom Android and iOS development by CodeAI Cloud.";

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
