import type { Metadata } from "next";
import { JetBrains_Mono, Sora, Syne } from "next/font/google";
import Script from "next/script";
import ConsultationProvider from "@/components/ConsultationProvider";
import FloatingContact from "@/components/FloatingContact";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  GOOGLE_ADS_ID,
  GTM_ID,
  SITE_HOST,
  SITE_NAME,
  SITE_URL,
  SITE_WWW_HOST,
} from "@/lib/site";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const titleDefault = "CodeAI Cloud — Mobile App Development";
const description =
  "Mobile app development — Android, iOS, cross-platform, UI/UX, and business applications built to ship.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: titleDefault,
    template: `%s · ${SITE_NAME}`,
  },
  description,
  applicationName: SITE_NAME,
  keywords: [
    "mobile app development",
    "affordable mobile application",
    "affordable application development",
    "Android app development",
    "iOS app development",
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
      className={`${syne.variable} ${sora.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        {/* Official GTM bootstrap — single container, first in <head> */}
        <Script id="gtm-bootstrap" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `}
        </Script>
        {/* Google Ads Google tag — one gtag.js, domain-linked for tag quality */}
        <Script
          id="google-ads-gtag-js"
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="beforeInteractive"
        />
        <Script id="google-ads-gtag-config" strategy="beforeInteractive">
          {`
            gtag('config', '${GOOGLE_ADS_ID}', {
              allow_enhanced_conversions: true,
              linker: {
                domains: ['${SITE_HOST}', '${SITE_WWW_HOST}']
              }
            });
          `}
        </Script>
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
