"use client";

import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { buildTelUrl } from "@/lib/utils";
import { useBooking } from "@/components/booking/BookingProvider";

interface TreatmentCtaProps {
  treatmentTitle: string;
  variant?: "primary" | "banner";
}

export function TreatmentCta({
  treatmentTitle,
  variant = "primary",
}: TreatmentCtaProps) {
  const { openBooking } = useBooking();

  if (variant === "banner") {
    return (
      <div className="flex flex-col gap-3.5 sm:flex-row">
        <button
          type="button"
          onClick={() => openBooking(treatmentTitle)}
          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-champagne px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:bg-ivory"
        >
          <MessageCircle className="h-4 w-4" />
          Enquire on WhatsApp
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>

        <a
          href={buildTelUrl()}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-white/50 hover:bg-white/10"
        >
          <Phone className="h-4 w-4 text-champagne" />
          Call {clinicConfig.contact.phoneDisplay}
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={() => openBooking(treatmentTitle)}
        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-ivory transition-all hover:bg-navy-soft"
      >
        <MessageCircle className="h-4 w-4 text-champagne" />
        Book {treatmentTitle} Consultation
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>

      <a
        href={buildTelUrl()}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/15 bg-surface px-6 py-3.5 text-sm font-medium text-navy transition-colors hover:border-teal/40 hover:text-teal"
      >
        <Phone className="h-4 w-4 text-teal" />
        Call Clinic
      </a>
    </div>
  );
}
