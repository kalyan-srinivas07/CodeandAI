import type { Metadata } from "next";
import Script from "next/script";
import ConsultationHost from "@/components/ConsultationHost";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GOOGLE_FONTS_EXTENDED_HREF } from "@/lib/google-fonts";
import { CLARITY_ID, GTM_ID, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const titleDefault = "Mobile App Development Company in Hyderabad | CodeAI Cloud";
const description =
  "CodeAI Cloud builds custom Android, iOS, and cross-platform mobile apps in Hyderabad — clear scope, affordable delivery, and free consultation.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: titleDefault,
    template: `%s · ${SITE_NAME}`,
  },
  description,
  applicationName: SITE_NAME,
  keywords: [
    "mobile app development company in Hyderabad",
    "mobile app development",
    "Android app development",
    "iOS app development",
    "cross-platform app development",
    "Flutter",
    "React Native",
    "custom business applications",
    "CodeAI Cloud",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: titleDefault,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: titleDefault,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <Script src="/site-bootstrap.js" strategy="beforeInteractive" />
        <Script id="site-config" strategy="beforeInteractive">
          {`window.__GTM_ID=${JSON.stringify(GTM_ID)};window.__CLARITY_ID=${JSON.stringify(CLARITY_ID)};`}
        </Script>
        <Script id="google-fonts-extended" strategy="lazyOnload">
          {`
            (function () {
              var href = ${JSON.stringify(GOOGLE_FONTS_EXTENDED_HREF)};
              var link = document.createElement("link");
              link.rel = "stylesheet";
              link.href = href;
              document.head.appendChild(link);
            })();
          `}
        </Script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.clarity.ms" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
      </head>
      <body className="flex min-h-full flex-col bg-transparent font-sans text-fog">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <ConsultationHost />
        <div className="india-flag-band india-flag-band-fixed" aria-hidden="true" />
      </body>
    </html>
  );
}
