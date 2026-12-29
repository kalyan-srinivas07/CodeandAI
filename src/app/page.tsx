import type { Metadata } from "next";
import CodeAiCloudLandingPage from "@/components/CodeAiCloudLandingPage";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Mobile App Development Company in Hyderabad | CodeAI Cloud";
const description =
  "CodeAI Cloud builds custom Android, iOS, and cross-platform mobile apps in Hyderabad — clear scope, affordable delivery, and free consultation.";

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    url: SITE_URL,
    title,
    description,
    siteName: SITE_NAME,
  },
  twitter: {
    title,
    description,
  },
};

export const dynamic = "force-static";
export const revalidate = 86400;

export default function Home() {
  return <CodeAiCloudLandingPage />;
}
