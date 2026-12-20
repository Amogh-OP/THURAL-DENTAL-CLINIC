import type { Metadata, Viewport } from "next";
import { MotionConfig } from "framer-motion";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import { clinicConfig } from "@/config/clinic";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { BookingDialog } from "@/components/booking/BookingDialog";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF7F2",
};

export const metadata: Metadata = {
  metadataBase: new URL(clinicConfig.siteUrl),
  title: {
    default: `${clinicConfig.brand.clinicName} | Orthodontist in Varanasi`,
    template: `%s | ${clinicConfig.brand.clinicName}`,
  },
  description:
    "Personalized orthodontic and dental care in Varanasi led by Dr. Anchit Thukral (MDS Orthodontist), practicing since 2015. Braces, Invisalign consultations, dental implants, and dental laser treatments.",
  keywords: [
    "orthodontist in Varanasi",
    "braces in Varanasi",
    "Invisalign consultation in Varanasi",
    "dental implants Varanasi",
    "dental laser treatments Varanasi",
    "Thukral Dental Clinic",
    "Dr. Anchit Thukral",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: clinicConfig.siteUrl,
    siteName: clinicConfig.brand.clinicName,
    title: `${clinicConfig.brand.clinicName} — Your Smile, Reimagined.`,
    description:
      "Personalized orthodontic and dental care in Varanasi, led by an MDS orthodontist practicing since 2015.",
    images: [
      {
        url: clinicConfig.hero.image,
        width: 1200,
        height: 900,
        alt: clinicConfig.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${clinicConfig.brand.clinicName} | Orthodontist in Varanasi`,
    description:
      "Personalized orthodontic and dental care in Varanasi, led by Dr. Anchit Thukral (MDS Orthodontist), practicing since 2015.",
    images: [clinicConfig.hero.image],
  },
  robots: {
    index: true,
    follow: true,
  },
};

function buildDentistJsonLd() {
  const { brand, doctor, contact, siteUrl, treatments } = clinicConfig;
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: brand.city,
    addressRegion: brand.region,
    addressCountry: "IN",
  };
  if (contact.streetAddress) address.streetAddress = contact.streetAddress;
  if (contact.postalCode) address.postalCode = contact.postalCode;

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: brand.clinicName,
    url: siteUrl,
    image: `${siteUrl}${clinicConfig.hero.image}`,
    description:
      "Orthodontic and dental clinic in Varanasi led by Dr. Anchit Thukral (MDS Orthodontist), practicing since 2015.",
    telephone: contact.phoneHref,
    hasMap: contact.googleMapsUrl,
    address,
    medicalSpecialty: "Orthodontics",
    foundingDate: brand.establishedYear,
    employee: {
      "@type": "Person",
      name: doctor.name,
      jobTitle: doctor.qualificationShort,
    },
    availableService: treatments.map((t) => ({
      "@type": "MedicalProcedure",
      name: t.title,
      description: t.summary,
    })),
  };

  if (contact.email) {
    jsonLd.email = contact.email;
  }

  return jsonLd;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildDentistJsonLd();

  return (
    <html lang="en">
      <body className="min-h-screen bg-ivory font-sans text-navy antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ivory focus:shadow-lg"
        >
          Skip to main content
        </a>

        <MotionConfig reducedMotion="user">
          <BookingProvider>
            <Header />
            <main id="main-content" className="min-h-[60vh]">
              {children}
            </main>
            <Footer />
            <MobileBottomBar />
            <BookingDialog />
          </BookingProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
