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
  title: "XrayOnCall – Portable Digital X-Ray & ECG at Home in Delhi NCR",
  description:
    "Professional portable digital X-ray and 12-lead ECG services at your doorstep across Delhi NCR. Verified digital reports by MD Radiologists within 15 minutes.",
  keywords: "portable x-ray, home x-ray, ecg at home, at-home x-ray reports, medical diagnostic reports, x-ray delhi gurgaon noida",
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
      </body>
    </html>
  );
}
