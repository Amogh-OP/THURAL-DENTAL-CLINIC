"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { Reveal } from "@/components/motion/Reveal";
import { BracesArtwork } from "@/components/ui/BracesArtwork";
import { useBooking } from "@/components/booking/BookingProvider";

export function TreatmentsSection() {
  const { openBooking } = useBooking();

  return (
    <section
      id="treatments"
      className="relative border-t border-navy/8 bg-ivory py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Signature Treatments</p>
            <h2 className="mt-4 font-display text-[2.45rem] font-medium leading-[1.08] tracking-[-0.015em] text-navy sm:text-[3.2rem]">
              Thoughtful Care,{" "}
              <span className="italic font-normal text-teal">
                Tailored to You
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="max-w-md">
            <p className="text-sm leading-relaxed text-slate-ink">
              Every treatment pathway begins with an unhurried clinical
              evaluation. Explore our four core areas of care in Varanasi and
              discuss suitability during your consultation.
            </p>
          </Reveal>
        </div>

        {/* 4 Visually Distinct Treatment Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {clinicConfig.treatments.map((treatment, index) => (
            <Reveal
              key={treatment.id}
              delay={index * 0.06}
              className="group flex h-full flex-col overflow-hidden rounded-[1.85rem] border border-navy/10 bg-surface shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1.5 hover:border-champagne/55 hover:shadow-[var(--shadow-card-hover)]"
            >
              {/* Image / Visual Header */}
              <Link
                href={`/treatments/${treatment.slug}`}
                className="relative block aspect-[4/3] overflow-hidden bg-ivory-deep"
                aria-label={`Learn more about ${treatment.title}`}
              >
                {treatment.isEditorialGraphic ? (
                  <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                    <BracesArtwork />
                  </div>
                ) : (
                  <Image
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                )}

                {/* Subtle number badge */}
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/75 bg-surface/92 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-navy shadow-sm backdrop-blur-sm">
                  <span className="text-teal">{treatment.number}</span>
                  <span className="h-2.5 w-px bg-navy/15" aria-hidden="true" />
                  <span className="uppercase">{treatment.eyebrow}</span>
                </span>
              </Link>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="font-display text-[2rem] font-medium leading-tight text-navy transition-colors group-hover:text-teal">
                  <Link href={`/treatments/${treatment.slug}`}>
                    {treatment.title}
                  </Link>
                </h3>

                <p className="mt-3 flex-1 text-sm leading-[1.78] text-slate-ink sm:text-[0.95rem]">
                  {treatment.cardDescription}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-5">
                  <Link
                    href={`/treatments/${treatment.slug}`}
                    className="group/link inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-teal"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => openBooking(treatment.title)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-ivory px-4 py-2 text-xs font-medium text-navy transition-all hover:border-navy hover:bg-navy hover:text-ivory"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-teal transition-colors" />
                    Enquire on WhatsApp
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Informational disclaimer */}
        <Reveal delay={0.18}>
          <p className="mt-10 text-center text-xs leading-relaxed text-navy/58">
            All descriptions are informational only. Individual suitability,
            clinical options, and expected outcomes are determined exclusively
            during an in-person consultation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
