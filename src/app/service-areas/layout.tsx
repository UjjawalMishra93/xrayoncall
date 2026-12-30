import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service Areas – Home X-Ray & ECG in Delhi, Gurugram, Noida & NCR",
  description:
    "Explore XrayOnCall service areas across Delhi, Gurugram, Noida, Faridabad & Ghaziabad. Fast 30-45 minute doorstep arrival for portable digital X-ray and 12-lead ECG.",
  keywords: [
    "home x-ray service areas delhi ncr",
    "portable x-ray south delhi",
    "home x-ray gurgaon",
    "home x-ray noida",
    "portable x-ray faridabad ghaziabad",
  ],
  alternates: {
    canonical: "/service-areas",
  },
  openGraph: {
    title: "Service Areas – Home X-Ray & ECG Across Delhi NCR | XrayOnCall",
    description:
      "Doorstep portable digital X-ray and 12-lead ECG across 50+ localities in Delhi, Gurugram, Noida, Faridabad & Ghaziabad.",
    url: "https://xrayoncall.com/service-areas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Service Areas – Home X-Ray & ECG Across Delhi NCR | XrayOnCall",
    description:
      "Doorstep portable digital X-ray and 12-lead ECG across Delhi, Gurugram, Noida, Faridabad & Ghaziabad.",
  },
};

export default function ServiceAreasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
