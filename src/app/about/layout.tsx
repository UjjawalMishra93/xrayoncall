import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About XrayOnCall – AERB-Approved Home Radiology in Delhi NCR",
  description:
    "XrayOnCall brings hospital-grade portable digital radiography and 12-lead ECG to your home across Delhi NCR. Led by certified technicians and MD Radiologists.",
  keywords: [
    "about xrayoncall",
    "aerb approved portable x-ray",
    "md radiologist home x-ray",
    "home diagnostic imaging delhi ncr",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About XrayOnCall – Home Digital X-Ray & ECG Specialists",
    description:
      "24/7 AERB-approved portable digital X-ray and 12-lead ECG at home across Delhi NCR, backed by MD Radiologists.",
    url: "https://xrayoncall.com/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About XrayOnCall – Home Digital X-Ray & ECG Specialists",
    description:
      "AERB-approved portable digital X-ray and 12-lead ECG at home across Delhi NCR.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
