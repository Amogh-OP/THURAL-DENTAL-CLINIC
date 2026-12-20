"use client";

import { MapPin, MessageCircle, Phone } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { buildTelUrl } from "@/lib/utils";
import { useBooking } from "@/components/booking/BookingProvider";

/**
 * Persistent mobile-only bottom action bar.
 * Footer carries matching bottom padding on mobile so nothing is ever obscured.
 */
export function MobileBottomBar() {
  const { openBooking } = useBooking();

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/12 bg-ivory/95 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-12px_32px_-20px_rgba(15,27,45,0.28)] backdrop-blur-md lg:hidden"
      role="region"
      aria-label="Quick clinic actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => openBooking()}
          className="inline-flex flex-col items-center justify-center gap-1 rounded-xl bg-navy px-2 py-2.5 text-[11px] font-medium text-ivory transition-colors active:bg-navy-soft"
        >
          <MessageCircle className="h-4 w-4 text-champagne" />
          <span>WhatsApp</span>
        </button>

        <a
          href={buildTelUrl()}
          className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-navy/12 bg-surface px-2 py-2.5 text-[11px] font-medium text-navy transition-colors active:bg-ivory-deep"
        >
          <Phone className="h-4 w-4 text-teal" />
          <span>Call</span>
        </a>

        <a
          href={clinicConfig.contact.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-navy/12 bg-surface px-2 py-2.5 text-[11px] font-medium text-navy transition-colors active:bg-ivory-deep"
        >
          <MapPin className="h-4 w-4 text-teal" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
