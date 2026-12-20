"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { clinicConfig, getVerifiedAddressLines } from "@/config/clinic";
import { buildTelUrl } from "@/lib/utils";
import { BrandMark } from "@/components/ui/BrandMark";
import { useBooking } from "@/components/booking/BookingProvider";

export function Footer() {
  const { openBooking } = useBooking();
  const addressLines = getVerifiedAddressLines();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy pb-28 pt-16 text-ivory lg:pb-12 lg:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/#home" className="inline-flex items-center gap-3.5">
              <BrandMark tone="light" className="h-11 w-11" />
              <div>
                <p className="font-display text-2xl font-medium tracking-tight text-ivory">
                  {clinicConfig.brand.clinicName}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-champagne">
                  {clinicConfig.brand.locationLabel}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/72">
              {clinicConfig.brand.tagline}, led by {clinicConfig.doctor.name} (
              {clinicConfig.doctor.qualificationShort}), practicing since{" "}
              {clinicConfig.brand.establishedYear}.
            </p>

            <button
              type="button"
              onClick={() => openBooking()}
              className="group mt-7 inline-flex items-center gap-2 rounded-full border border-champagne/50 bg-white/5 px-5 py-2.5 text-sm font-medium text-ivory transition-all hover:border-champagne hover:bg-champagne hover:text-navy"
            >
              <MessageCircle className="h-4 w-4" />
              Book on WhatsApp
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {clinicConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne">
              Treatments
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {clinicConfig.treatments.map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    href={`/treatments/${treatment.slug}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-ivory"
                  >
                    <span className="text-[11px] text-champagne/80">
                      {treatment.number}
                    </span>
                    {treatment.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne">
              Contact &amp; Location
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory/78">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <div>
                  <p>{addressLines.join(", ")}</p>
                  <a
                    href={clinicConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-champagne underline-offset-4 hover:underline"
                  >
                    Open Google Maps Directions
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-champagne" />
                <a
                  href={buildTelUrl()}
                  className="transition-colors hover:text-ivory"
                >
                  {clinicConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-champagne" />
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="transition-colors hover:text-ivory"
                >
                  WhatsApp Enquiry
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom disclaimer & legal */}
        <div className="flex flex-col gap-4 pt-8 text-xs leading-relaxed text-ivory/55 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl">
            Treatment suitability, timelines, and fees are determined
            individually during an in-person clinical consultation. Information
            on this website is educational and does not constitute medical
            diagnosis.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-5">
            <Link
              href="/privacy"
              className="transition-colors hover:text-ivory"
            >
              Privacy Information
            </Link>
            <span>
              &copy; {currentYear} {clinicConfig.brand.clinicName}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
