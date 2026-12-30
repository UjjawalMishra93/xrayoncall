import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { BookingProvider } from "@/context/BookingContext";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://xrayoncall.com"),
  title: {
    default: "XrayOnCall – Portable Digital X-Ray & ECG at Home in Delhi NCR",
    template: "%s | XrayOnCall",
  },
  description:
    "Professional portable digital X-ray and 12-lead ECG services at your doorstep across Delhi NCR. Verified digital reports by MD Radiologists within 15 minutes.",
  keywords: [
    "portable x-ray at home",
    "home x-ray delhi ncr",
    "ecg at home delhi",
    "digital x-ray at home gurgaon",
    "portable x-ray noida",
    "12 lead ecg at home",
    "md radiologist x-ray report",
    "24/7 home x-ray service",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://xrayoncall.com",
    siteName: "XrayOnCall",
    title: "XrayOnCall – Portable Digital X-Ray & ECG at Home in Delhi NCR",
    description:
      "AERB-approved portable digital X-ray and 12-lead ECG at your doorstep across Delhi, Gurugram, Noida, Faridabad & Ghaziabad. MD Radiologist reports in 15 minutes.",
    images: [
      {
        url: "/logofinal.png",
        width: 800,
        height: 600,
        alt: "XrayOnCall – Portable Digital X-Ray & ECG at Home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "XrayOnCall – Portable Digital X-Ray & ECG at Home in Delhi NCR",
    description:
      "Portable digital X-ray and 12-lead ECG at your doorstep across Delhi NCR with MD Radiologist reports in 15 minutes.",
    images: ["/logofinal.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logofinal.png",
    shortcut: "/logofinal.png",
    apple: "/logofinal.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        {/* Google Tag Manager — must be as high in <head> as possible */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-T6XBQJX6');
            `,
          }}
        />
        {/* Google Analytics 4 */}
        <Script
          id="ga4-script"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-ELQTPX5797"
        />
        <Script
          id="ga4-config"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-ELQTPX5797');
            `,
          }}
        />
      </head>
      <body className="overflow-x-hidden bg-white text-gray-900 antialiased font-sans">
        {/* Google Tag Manager (noscript) — immediately after <body> opens */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T6XBQJX6"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <BookingProvider>
          {children}
        </BookingProvider>
        <Script
          id="medical-business-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              name: "XrayOnCall",
              url: "https://xrayoncall.com",
              logo: "https://xrayoncall.com/logofinal.png",
              image: "https://xrayoncall.com/hero-xray-crisp.jpg",
              description:
                "24/7 AERB-approved portable digital X-ray and 12-lead ECG at home across Delhi NCR with MD Radiologist verified reports in 15 minutes.",
              telephone: "+91-8130198004",
              email: "info@xrayoncall.com",
              priceRange: "₹₹",
              areaServed: [
                { "@type": "City", name: "New Delhi" },
                { "@type": "City", name: "Gurugram" },
                { "@type": "City", name: "Noida" },
                { "@type": "City", name: "Faridabad" },
                { "@type": "City", name: "Ghaziabad" },
              ],
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "00:00",
                  closes: "23:59",
                },
              ],
              medicalSpecialty: "Radiology",
            }),
          }}
        />
      </body>
    </html>
  );
}
