import type { Metadata } from "next";
import Script from "next/script";
import ConsultationProvider from "@/components/ConsultationProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DeferredSectionScrollListener from "@/components/DeferredSectionScrollListener";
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
        <link rel="preload" href="/fonts/syne-700-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/sora-400-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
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
        <Script id="google-tag-gtm" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
            (function (w, d, s, l, i) {
              var f = d.getElementsByTagName(s)[0];
              var j = d.createElement(s);
              var dl = l !== "dataLayer" ? "&l=" + l : "";
              j.async = true;
              j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
              f.parentNode.insertBefore(j, f);
            })(window, document, "script", "dataLayer", "${GTM_ID}");
          `}
        </Script>
        <Script id="microsoft-clarity" strategy="lazyOnload">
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
          <DeferredSectionScrollListener />
          <Header />
          <main id="main-content" className="flex-1" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <div className="india-flag-band india-flag-band-fixed" aria-hidden="true" />
        </ConsultationProvider>
      </body>
    </html>
  );
}
