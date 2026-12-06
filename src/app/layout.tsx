import type { Metadata } from "next";
import Script from "next/script";
import ConsultationProvider from "@/components/ConsultationProvider";
import FloatingContact from "@/components/FloatingContact";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionScrollListener from "@/components/SectionScrollListener";
import { CLARITY_ID, GTM_ID, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

/** Google Fonts via <link> — avoids Vercel Turbopack next/font/google resolve failures */
const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Sora:wght@400;500;600&family=Syne:wght@600;700;800&display=swap";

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
        {/* Single Google tag for this container — immediately after <head> */}
        <Script
          id="google-tag-gtm"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="beforeInteractive"
        />
        <Script id="google-tag-datalayer" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_ID}");
          `}
        </Script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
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
        <ConsultationProvider>
          <SectionScrollListener />
          <Header />
          <main id="main-content" className="flex-1" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <div className="india-flag-band india-flag-band-fixed" aria-hidden="true" />
          <FloatingContact />
        </ConsultationProvider>
      </body>
    </html>
  );
}
