import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact XrayOnCall – 24/7 Home X-Ray & ECG Booking",
  description:
    "Call +91 8130198004 or book online for 24/7 portable digital X-ray and 12-lead ECG at home in Delhi, Gurugram, Noida, Faridabad & Ghaziabad.",
  keywords: [
    "contact xrayoncall",
    "book home x-ray delhi",
    "24/7 portable x-ray phone number",
    "home ecg booking delhi ncr",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact XrayOnCall – 24/7 Home X-Ray & ECG Booking",
    description:
      "Reach our 24/7 dispatch team at +91 8130198004 or info@xrayoncall.com for doorstep digital X-ray & ECG across Delhi NCR.",
    url: "https://xrayoncall.com/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact XrayOnCall – 24/7 Home X-Ray & ECG Booking",
    description:
      "24/7 doorstep digital X-ray & ECG booking across Delhi NCR.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
