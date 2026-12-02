import type { Metadata } from "next";
import MobileAppDevLandingPage from "@/components/MobileAppDevLandingPage";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Mobile App Development Company in Hyderabad";
const description =
  "Hire CodeAI Cloud for Android, iOS, and cross-platform app development in Hyderabad — dental clinic software, law practice apps, and custom business applications.";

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
  twitter: {
    title: `${title} · ${SITE_NAME}`,
    description,
  },
};

export default function MobileApplicationDevelopmentPage() {
  return <MobileAppDevLandingPage />;
}
