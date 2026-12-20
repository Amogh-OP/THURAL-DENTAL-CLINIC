import type { Metadata } from "next";
import { clinicConfig } from "@/config/clinic";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutDoctorSection } from "@/components/sections/AboutDoctorSection";
import { TreatmentsSection } from "@/components/sections/TreatmentsSection";
import { PatientJourneySection } from "@/components/sections/PatientJourneySection";
import { SmileGallerySection } from "@/components/sections/SmileGallerySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactLocationSection } from "@/components/sections/ContactLocationSection";

export const metadata: Metadata = {
  title: {
    absolute: `${clinicConfig.brand.clinicName} | Orthodontist in Varanasi`,
  },
  description:
    "Your Smile, Reimagined. Personalized orthodontic and dental care in Varanasi led by Dr. Anchit Thukral (MDS Orthodontist), practicing since 2015. Book a consultation for braces, Invisalign, dental implants, or dental laser treatments.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutDoctorSection />
      <TreatmentsSection />
      <PatientJourneySection />
      <SmileGallerySection />
      <FaqSection />
      <ContactLocationSection />
    </>
  );
}
