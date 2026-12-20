"use client";

import { CalendarCheck, Compass, MessageCircle, Sparkles } from "lucide-react";
import { clinicConfig, type JourneyStep } from "@/config/clinic";
import { Reveal } from "@/components/motion/Reveal";

const ICON_MAP: Record<JourneyStep["icon"], typeof MessageCircle> = {
  message: MessageCircle,
  calendar: CalendarCheck,
  compass: Compass,
  sparkles: Sparkles,
};

export function PatientJourneySection() {
  return (
    <section
      id="journey"
      className="relative border-t border-navy/8 bg-navy py-20 text-ivory sm:py-24 lg:py-32"
    >
      {/* Subtle architectural background glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(43,103,107,0.34), transparent 46%), radial-gradient(circle at 86% 80%, rgba(198,176,137,0.2), transparent 48%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-champagne">
            Patient Journey
          </p>
          <h2 className="mt-4 font-display text-[2.45rem] font-medium leading-[1.08] tracking-[-0.015em] text-ivory sm:text-[3.2rem]">
            A Calm, Guided{" "}
            <span className="italic font-normal text-champagne">
              Experience
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-[1.78] text-ivory/72 sm:text-[0.98rem]">
            From your first WhatsApp enquiry to follow-up planning, every visit
            is organized around clarity, comfort, and informed decision-making.
          </p>
        </Reveal>

        {/* Desktop connected timeline / Mobile stacked cards */}
        <div className="relative mt-16">
          {/* Horizontal connecting champagne hairline on desktop */}
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-9 hidden h-px bg-gradient-to-r from-champagne/20 via-champagne/65 to-champagne/20 lg:block"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {clinicConfig.patientJourney.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <Reveal
                  key={item.step}
                  delay={idx * 0.08}
                  className="relative flex flex-col"
                >
                  {/* Step marker */}
                  <div className="mb-6 hidden items-center justify-center lg:flex">
                    <div className="relative z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-champagne/55 bg-navy shadow-[0_0_0_8px_rgba(15,27,45,0.95)]">
                      <Icon className="h-6 w-6 text-champagne" />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex h-full flex-col rounded-[1.6rem] border border-white/12 bg-white/[0.045] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-champagne/45 hover:bg-white/[0.07] sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl font-normal text-champagne">
                        {item.step}
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-champagne lg:hidden">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[1.55rem] font-medium leading-snug text-ivory">
                      {item.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-[1.75] text-ivory/74">
                      {item.description}
                    </p>

                    <p className="mt-5 border-t border-white/10 pt-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-champagne/85">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
