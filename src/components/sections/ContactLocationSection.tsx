"use client";

import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { clinicConfig, getVerifiedAddressLines } from "@/config/clinic";
import { buildTelUrl } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { useBooking } from "@/components/booking/BookingProvider";

export function ContactLocationSection() {
  const { openBooking } = useBooking();
  const addressLines = getVerifiedAddressLines();
  const hasStreetAddress = Boolean(clinicConfig.contact.streetAddress);
  const hasOpeningHours = clinicConfig.contact.openingHours.length > 0;

  return (
    <section
      id="contact"
      className="relative border-t border-navy/8 bg-ivory py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Visit &amp; Connect</p>
          <h2 className="mt-4 font-display text-[2.45rem] font-medium leading-[1.08] tracking-[-0.015em] text-navy sm:text-[3.2rem]">
            Find Us in{" "}
            <span className="italic font-normal text-teal">Varanasi</span>
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-slate-ink sm:text-[0.98rem]">
            Reach out on WhatsApp or phone to request a consultation time, ask
            about fees, or confirm directions before visiting the clinic.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact details panel */}
          <Reveal className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-[2rem] border border-navy/10 bg-surface p-7 shadow-[var(--shadow-card)] sm:p-10">
              <div className="space-y-8">
                {/* Location */}
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-teal/20 bg-teal-soft/75 text-teal">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy/60">
                      Location
                    </p>
                    <p className="mt-1 font-display text-2xl font-medium text-navy">
                      {clinicConfig.brand.clinicName}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-ink">
                      {addressLines.join(", ")}
                    </p>
                    {!hasStreetAddress && (
                      <p className="mt-2 inline-block rounded-lg border border-champagne/40 bg-ivory px-3 py-1.5 text-xs text-navy/70">
                        Tap Directions below to open the clinic on Google Maps
                        for turn-by-turn navigation.
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone / WhatsApp */}
                <div className="flex items-start gap-4 border-t border-navy/8 pt-7">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-teal/20 bg-teal-soft/75 text-teal">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy/60">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={buildTelUrl()}
                      className="mt-1 inline-block font-display text-2xl font-medium text-navy transition-colors hover:text-teal"
                    >
                      {clinicConfig.contact.phoneDisplay}
                    </a>
                    <p className="mt-1 text-xs text-slate-ink">
                      Direct call or WhatsApp consultation enquiry
                    </p>
                  </div>
                </div>

                {/* Opening hours */}
                <div className="flex items-start gap-4 border-t border-navy/8 pt-7">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-teal/20 bg-teal-soft/75 text-teal">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy/60">
                      Consultation Hours
                    </p>
                    {hasOpeningHours ? (
                      <ul className="mt-1.5 space-y-1 text-sm text-slate-ink">
                        {clinicConfig.contact.openingHours.map((row) => (
                          <li key={row.days} className="flex gap-4">
                            <span className="font-medium text-navy">
                              {row.days}
                            </span>
                            <span>{row.hours}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-ink">
                        {clinicConfig.contact.hoursNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-9 flex flex-col gap-3 border-t border-navy/8 pt-7 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-ivory transition-all hover:bg-navy-soft"
                >
                  <MessageCircle className="h-4 w-4 text-champagne" />
                  Book on WhatsApp
                </button>

                <a
                  href={buildTelUrl()}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/15 bg-ivory px-6 py-3.5 text-sm font-medium text-navy transition-colors hover:border-teal/40 hover:text-teal"
                >
                  <Phone className="h-4 w-4" />
                  Call Clinic
                </a>

                <a
                  href={clinicConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-champagne/60 bg-champagne-light/35 px-6 py-3.5 text-sm font-medium text-navy transition-colors hover:border-champagne hover:bg-champagne-light/60"
                >
                  <Navigation className="h-4 w-4 text-teal" />
                  Directions
                </a>
              </div>
            </div>
          </Reveal>

          {/* Tasteful architectural map card pointing strictly to verified Google Maps URL */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <a
              href={clinicConfig.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-[2rem] border border-navy/12 bg-navy p-8 text-ivory shadow-[var(--shadow-editorial)] sm:p-10"
              aria-label={`Open ${clinicConfig.brand.clinicName} location on Google Maps`}
            >
              {/* Subtle stylized architectural contour grid (abstract — never an unrelated map pin!) */}
              <svg
                viewBox="0 0 600 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-25 transition-transform duration-700 group-hover:scale-105"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#2B676B" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#0F1B2D" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="300" cy="250" r="240" fill="url(#mapGlow)" />
                <g stroke="#C6B089" strokeOpacity="0.45" strokeWidth="1">
                  <path d="M0 90H600M0 190H600M0 290H600M0 390H600" />
                  <path d="M100 0V500M220 0V500M340 0V500M460 0V500" />
                  <circle cx="300" cy="250" r="76" strokeDasharray="4 6" />
                  <circle cx="300" cy="250" r="138" strokeOpacity="0.3" />
                  <circle cx="300" cy="250" r="206" strokeOpacity="0.2" />
                </g>
                {/* Gentle river-inspired curved contour */}
                <path
                  d="M-20 390C110 340 190 420 310 365C430 310 490 265 620 290"
                  stroke="#FAF7F2"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                />
              </svg>

              {/* Top badge */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-white/8 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                  Verified Maps Link
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-ivory transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-champagne group-hover:text-navy">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              {/* Center pin emblem */}
              <div className="relative z-10 my-10 flex flex-col items-center text-center">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-champagne/60 bg-teal/25 shadow-[0_0_0_14px_rgba(198,176,137,0.08)] backdrop-blur-sm transition-transform duration-500 group-hover:scale-105">
                  <MapPin className="h-8 w-8 text-champagne" />
                </div>
                <p className="mt-6 font-display text-3xl font-medium text-ivory sm:text-[2.2rem]">
                  {clinicConfig.brand.locationLabel}
                </p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ivory/72">
                  Open the clinic&rsquo;s supplied Google Maps pin for exact
                  route navigation and live traffic directions.
                </p>
              </div>

              {/* Bottom CTA strip */}
              <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-sm font-medium text-champagne">
                <span>Open in Google Maps</span>
                <span className="inline-flex items-center gap-1 text-ivory/80 transition-colors group-hover:text-ivory">
                  Get Directions
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
