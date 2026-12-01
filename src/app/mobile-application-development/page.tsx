import type { Metadata } from "next";
import MobileAppDevLandingPage from "@/components/MobileAppDevLandingPage";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Mobile App Development Company in Hyderabad";
const description =
  "CodeAI Cloud builds custom Android, iOS, and cross-platform apps in Hyderabad — healthcare, dental clinic software, law-company apps, and business applications shaped to your needs.";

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
