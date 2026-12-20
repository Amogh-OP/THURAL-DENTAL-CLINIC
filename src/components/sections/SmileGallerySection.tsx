"use client";

import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Configurable Smile Gallery
 * -------------------------------------------------------------------------
 * Strictly remains hidden until:
 * 1. `clinicConfig.gallery.enabled === true`
 * 2. At least one case exists with `consentVerified === true`
 *
 * No fabricated before-and-after results, testimonials, or patient identities
 * are ever rendered.
 */
export function SmileGallerySection() {
  const verifiedCases = clinicConfig.gallery.enabled
    ? clinicConfig.gallery.items.filter((item) => item.consentVerified)
    : [];

  if (verifiedCases.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery"
      className="relative border-t border-navy/8 bg-surface py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{clinicConfig.gallery.eyebrow}</p>
          <h2 className="mt-4 font-display text-[2.45rem] font-medium leading-[1.08] tracking-[-0.015em] text-navy sm:text-[3.2rem]">
            {clinicConfig.gallery.headline}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-ink sm:text-[0.98rem]">
            {clinicConfig.gallery.subtitle}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {verifiedCases.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.08}
              className="overflow-hidden rounded-[1.8rem] border border-navy/10 bg-ivory p-5 shadow-[var(--shadow-card)] sm:p-6"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ivory-deep">
                  <Image
                    src={item.beforeImage}
                    alt={item.beforeAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-navy/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-sm">
                    Before
                  </figcaption>
                </figure>
                <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ivory-deep">
                  <Image
                    src={item.afterImage}
                    alt={item.afterAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-teal/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-sm">
                    After
                  </figcaption>
                </figure>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-navy">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/20 bg-teal-soft/70 px-3 py-1 text-[11px] font-medium text-teal-deep">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Consent Verified
                </span>
              </div>
              {item.notes && (
                <p className="mt-2.5 text-xs leading-relaxed text-slate-ink">
                  {item.notes}
                </p>
              )}
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-xs text-navy/55">
          Individual outcomes vary. All images reflect consented clinical cases
          and do not guarantee similar results.
        </p>
      </div>
    </section>
  );
}
