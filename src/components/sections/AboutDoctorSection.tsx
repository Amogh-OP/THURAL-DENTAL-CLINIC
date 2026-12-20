"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { Reveal } from "@/components/motion/Reveal";
import { useBooking } from "@/components/booking/BookingProvider";

export function AboutDoctorSection() {
  const { openBooking } = useBooking();
  const hasRealPortrait = Boolean(clinicConfig.doctor.portraitUrl);
  const displayImage =
    clinicConfig.doctor.portraitUrl || clinicConfig.doctor.studioFallbackImage;
  const displayAlt = hasRealPortrait
    ? clinicConfig.doctor.portraitAlt
    : clinicConfig.doctor.studioFallbackAlt;

  return (
    <section
      id="about"
      className="relative border-t border-navy/8 bg-surface py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial portrait / studio visual area */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                className="pointer-events-none absolute -bottom-4 -left-4 right-5 top-5 rounded-[2rem] border border-champagne/40"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.85rem] bg-ivory-deep shadow-[var(--shadow-editorial)]">
                <Image
                  src={displayImage}
                  alt={displayAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>

          {/* Editorial bio content */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">About The Doctor</p>
              <h2 className="mt-4 font-display text-[2.45rem] font-medium leading-[1.08] tracking-[-0.015em] text-navy sm:text-[3.2rem]">
                Expertise Behind{" "}
                <span className="italic font-normal text-teal">Your Smile</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full border border-navy/12 bg-ivory px-4 py-1.5 text-xs font-semibold tracking-[0.06em] text-navy">
                  {clinicConfig.doctor.name}
                </span>
                <span className="inline-flex items-center rounded-full border border-teal/25 bg-teal-soft/75 px-4 py-1.5 text-xs font-semibold tracking-[0.06em] text-teal-deep">
                  {clinicConfig.doctor.qualification}
                </span>
                <span className="inline-flex items-center rounded-full border border-champagne/45 bg-champagne-light/40 px-4 py-1.5 text-xs font-semibold tracking-[0.06em] text-navy/85">
                  {clinicConfig.doctor.experienceLabel}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-7 space-y-5 text-[0.98rem] leading-[1.82] text-slate-ink sm:text-[1.02rem]">
                {clinicConfig.doctor.bioParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="mt-8 grid grid-cols-1 gap-3.5 border-y border-navy/10 py-6 sm:grid-cols-3">
                {clinicConfig.doctor.editableDetails.focusAreas.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-navy/85 sm:text-[13px]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => openBooking("General Consultation")}
                  className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-ivory transition-all hover:bg-navy-soft"
                >
                  Schedule a Consultation
                  <ArrowRight className="h-4 w-4 text-champagne transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
