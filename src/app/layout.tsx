import type { Metadata } from "next";
import { cookies } from "next/headers";
import Script from "next/script";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import { LangProvider } from "@/contexts/LangContext";
import type { Lang } from "@/contexts/LangContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://umbrella.sa"),
  title: {
    default: "Business Umbrella | Event Management & Creative Agency — Saudi Arabia",
    template: "%s | Business Umbrella",
  },
  description:
    "16+ years crafting unforgettable events, conferences, brand activations, and live experiences across Saudi Arabia, UAE, and Egypt. Your vision, our execution.",
  openGraph: {
    siteName: "Business Umbrella",
    type: "website",
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Business Umbrella" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Business Umbrella",
  alternateName: "مظلة الأعمال",
  url: "https://umbrella.sa",
  logo: "https://umbrella.sa/images/bu_logo_4.png",
  email: "hello@umbrella.sa",
  telephone: "+966112666627",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2nd Floor, Al Hamra City Building",
    addressLocality: "Riyadh",
    postalCode: "13225",
    addressCountry: "SA",
  },
  areaServed: ["SA", "AE", "EG"],
  sameAs: [],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  // Arabic unless the visitor chose English
  const lang: Lang = cookieStore.get("bu-lang")?.value === "en" ? "en" : "ar";

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link
          rel="preload"
          as="font"
          href="/fonts/Amazing%20Grotesk%20Demi.otf"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          href="/fonts/Cairo-700.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          href="/fonts/Cairo-400.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0W3JXR0FBB"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0W3JXR0FBB');
          `}
        </Script>
        <LangProvider initialLang={lang}>
          {children}
          <WhatsAppButton />
        </LangProvider>
      </body>
    </html>
  );
}
