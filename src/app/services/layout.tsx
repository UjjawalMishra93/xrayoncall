import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portable Digital X-Ray Services at Home in Delhi NCR",
  description:
    "Book AERB-approved portable digital X-ray at home in Delhi, Gurugram, Noida, Faridabad & Ghaziabad. Chest, Spine, Limb, Pelvis & Skull X-rays with 15-min MD Radiologist reports.",
  keywords: [
    "portable digital x-ray at home",
    "chest x-ray at home delhi",
    "spine x-ray at home",
    "limb x-ray at home",
    "pelvis x-ray at home",
    "home x-ray services delhi ncr",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Portable Digital X-Ray Services at Home | XrayOnCall",
    description:
      "Chest, Spine, Limb, Pelvis & Skull digital X-rays at your doorstep across Delhi NCR. MD Radiologist reports within 15 minutes.",
    url: "https://xrayoncall.com/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portable Digital X-Ray Services at Home | XrayOnCall",
    description:
      "AERB-approved portable digital X-rays at your doorstep across Delhi NCR with 15-minute MD Radiologist reports.",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is portable digital X-ray at home safe?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. XrayOnCall uses AERB-approved low-dose portable digital X-ray machines operated by certified radiology technicians with proper radiation shielding.",
        },
      },
      {
        "@type": "Question",
        name: "How fast do I get my X-ray report?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Digital X-ray images are available immediately, and a verified report signed by an MD Radiologist is delivered within 15 minutes via WhatsApp and email.",
        },
      },
      {
        "@type": "Question",
        name: "Which X-ray types can be done at home?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We perform Chest X-Ray, Spine X-Ray (Cervical, Thoracic, Lumbar), Limb & Joint X-Ray (Knee, Hip, Shoulder, Hand, Foot), Pelvis X-Ray, and Skull/Sinus X-Ray at home across Delhi NCR.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}
