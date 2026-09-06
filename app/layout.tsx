import type { Metadata } from "next";
import { Inter, Instrument_Serif, Outfit } from "next/font/google";
import { clinic } from "@/lib/content";
import "./globals.css";
import DemoNotice from "@/components/DemoNotice";

/* Outfit is the closest web face to the geometric, wide-tracked AZURA
   wordmark. Inter carries body copy. Instrument Serif appears only as
   the italic accent inside headlines — rationed, so it stays a texture
   rather than a second voice. */
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Azura Clinic — Dermatology, Laser & Aesthetics in Muscat",
  description:
    "A specialist-led skin clinic in Sarooj, Muscat. 28 dermatology, laser and aesthetic treatments delivered by specialist dermatologists on medical-grade platforms. Oman CX Best Brand 2025 & 2026.",
  keywords: [
    "dermatology Muscat",
    "skin clinic Oman",
    "laser hair removal Muscat",
    "botox Muscat",
    "HydraFacial Oman",
    "Azura Clinic",
  ],
  openGraph: {
    title: "Azura Clinic — Elevating Beauty & Wellness",
    description:
      "Specialist dermatology, laser and aesthetic medicine in Sarooj, Muscat. Oman CX Best Brand two years running.",
    type: "website",
    locale: "en_OM",
  },
  other: {
    "format-detection": "telephone=no",
  },
};

/** Local business schema — a clinic lives on local search. */
const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: clinic.name,
  legalName: clinic.legal,
  slogan: clinic.tagline,
  medicalSpecialty: "Dermatology",
  telephone: clinic.phone,
  email: clinic.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: clinic.district,
    addressRegion: clinic.city,
    addressCountry: "OM",
  },
  openingHours: "Sa-Fr 09:00-21:00",
  sameAs: Object.values(clinic.social),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${instrument.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <DemoNotice brand="Azura Clinic" />
        {children}
      </body>
    </html>
  );
}
