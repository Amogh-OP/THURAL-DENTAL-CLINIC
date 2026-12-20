"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { clinicConfig, type FaqItem } from "@/config/clinic";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: readonly { id?: string; question: string; answer: string }[];
  idPrefix?: string;
}

export function FaqAccordion({ items, idPrefix = "faq" }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-navy/10 border-y border-navy/10">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${idPrefix}-trigger-${item.id || idx}`;
        const panelId = `${idPrefix}-panel-${item.id || idx}`;

        return (
          <div key={item.id || item.question} className="py-1">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors focus-visible:rounded-lg"
              >
                <span className="font-display text-[1.42rem] font-medium leading-snug text-navy transition-colors group-hover:text-teal sm:text-[1.6rem]">
                  {item.question}
                </span>
                <span
                  className={cn(
                    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                    isOpen
                      ? "rotate-45 border-navy bg-navy text-ivory"
                      : "border-navy/15 bg-surface text-navy group-hover:border-teal/40 group-hover:text-teal"
                  )}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-6 pr-12 text-sm leading-[1.82] text-slate-ink sm:text-[0.97rem]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function FaqSection() {
  const items: readonly FaqItem[] = clinicConfig.faqs;

  return (
    <section
      id="faqs"
      className="relative border-t border-navy/8 bg-surface py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Frequently Asked Questions</p>
            <h2 className="mt-4 font-display text-[2.45rem] font-medium leading-[1.08] tracking-[-0.015em] text-navy sm:text-[3.1rem]">
              Clear Answers{" "}
              <span className="italic font-normal text-teal">
                Before You Visit
              </span>
            </h2>
            <p className="mt-5 text-sm leading-[1.8] text-slate-ink">
              Helpful guidance on booking a consultation, comparing treatment
              categories, and reaching our clinic in Varanasi. For personalized
              advice, timelines, or fees, please contact us directly.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={items} idPrefix="home-faq" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
