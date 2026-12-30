import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Home X-Ray & ECG Works – 3 Simple Steps",
  description:
    "Learn how XrayOnCall delivers hospital-grade portable digital X-ray and 12-lead ECG at your doorstep in 30-45 minutes with MD Radiologist verified reports in 15 minutes.",
  keywords: [
    "how home x-ray works",
    "portable x-ray process",
    "home ecg booking process",
    "15 minute x-ray report",
    "xrayoncall how it works",
  ],
  alternates: {
    canonical: "/how-it-works",
  },
  openGraph: {
    title: "How Home X-Ray & ECG Works | XrayOnCall",
    description:
      "Book online or by phone, get scanned at home in 30-45 minutes, and receive MD Radiologist verified digital reports in 15 minutes.",
    url: "https://xrayoncall.com/how-it-works",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How Home X-Ray & ECG Works | XrayOnCall",
    description:
      "Simple 3-step home X-ray and ECG process across Delhi NCR with 15-minute digital reports.",
  },
};

export default function HowItWorksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
