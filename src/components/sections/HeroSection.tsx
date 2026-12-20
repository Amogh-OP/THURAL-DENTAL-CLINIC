"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { useBooking } from "@/components/booking/BookingProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { openBooking } = useBooking();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Subtle editorial parallax — automatically softened/disabled by MotionConfig reducedMotion="user"
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const cardFloatY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative overflow-hidden ivory-grain pb-20 pt-10 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-16"
    >
      {/* Delicate top editorial hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial copy column */}
          <div className="relative z-10 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-champagne/45 bg-surface/85 px-4 py-1.5 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-navy/80">
                {clinicConfig.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: EASE }}
              className="font-display text-[3.1rem] font-medium leading-[1.03] tracking-[-0.02em] text-navy sm:text-[4.25rem] lg:text-[4.85rem]"
            >
              Your Smile,
              <br />
              <span className="italic font-normal text-teal">Reimagined.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.16, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-[1.75] text-slate-ink sm:text-[1.08rem]"
            >
              {clinicConfig.hero.supportingCopy}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EASE }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => openBooking()}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-navy px-7 py-4 text-sm font-medium text-ivory shadow-[var(--shadow-card)] transition-all hover:bg-navy-soft hover:shadow-[var(--shadow-card-hover)]"
              >
                <MessageCircle className="h-4 w-4 text-champagne" />
                {clinicConfig.hero.primaryCta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <Link
                href="/#treatments"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy/16 bg-surface/80 px-7 py-4 text-sm font-medium text-navy transition-all hover:border-teal/45 hover:bg-surface"
              >
                {clinicConfig.hero.secondaryCta}
                <ArrowRight className="h-4 w-4 text-teal transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.ul
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-navy/10 pt-6"
              aria-label="Clinic credentials and location"
            >
              {clinicConfig.hero.trustIndicators.map((indicator) => (
                <li
                  key={indicator}
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.04em] text-navy/80 sm:text-[13px]"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0 text-teal" />
                  <span>{indicator}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right sculptural editorial visual column */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.12, ease: EASE }}
              className="relative mx-auto max-w-2xl"
            >
              {/* Soft architectural halo border behind frame */}
              <div
                className="pointer-events-none absolute -right-4 -top-4 bottom-6 left-6 rounded-[2.25rem] border border-champagne/40"
                aria-hidden="true"
              />

              {/* Primary framed visual with subtle scroll parallax */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/80 bg-ivory-deep shadow-[var(--shadow-editorial)] sm:aspect-[16/13]">
                <motion.div
                  style={{ y: imageY }}
                  className="relative h-[112%] w-full -top-[4%]"
                >
                  <Image
                    src={clinicConfig.hero.image}
                    alt={clinicConfig.hero.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </motion.div>

                {/* Restrained warm vignette for depth */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-navy/18 via-transparent to-champagne/10"
                  aria-hidden="true"
                />
              </div>

              {/* Floating subtle editorial credential card */}
              <motion.div
                style={{ y: cardFloatY }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.42, ease: EASE }}
                className="absolute -bottom-5 left-4 right-4 max-w-xs rounded-2xl border border-white/80 bg-surface/94 px-5 py-4 shadow-[var(--shadow-card)] backdrop-blur-md sm:-left-6 sm:right-auto sm:bottom-8"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal">
                  Consultation-Led Care
                </p>
                <p className="mt-1 font-display text-xl font-medium leading-tight text-navy">
                  {clinicConfig.doctor.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-ink">
                  {clinicConfig.doctor.qualificationShort} · Since{" "}
                  {clinicConfig.brand.establishedYear}
                </p>
              </motion.div>

              {/* Subtle top-right architectural monogram chip */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
                className="absolute right-4 top-4 hidden rounded-full border border-white/75 bg-navy/82 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-sm sm:inline-flex sm:items-center sm:gap-2"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-champagne" aria-hidden="true" />
                {clinicConfig.brand.clinicName}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Minimal editorial scroll cue */}
        <div className="mt-16 hidden items-center justify-between border-t border-navy/8 pt-5 lg:flex">
          <p className="text-xs tracking-[0.14em] text-navy/55 uppercase">
            Braces · Invisalign · Dental Implants · Dental Laser Treatments
          </p>
          <Link
            href="/#about"
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-navy/65 transition-colors hover:text-teal"
          >
            Scroll to explore
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
