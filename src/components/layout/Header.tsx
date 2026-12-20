"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { buildTelUrl, cn } from "@/lib/utils";
import { BrandMark } from "@/components/ui/BrandMark";
import { useBooking } from "@/components/booking/BookingProvider";

export function Header() {
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-navy/10 bg-ivory/92 shadow-[0_8px_30px_-24px_rgba(15,27,45,0.22)] backdrop-blur-md"
          : "border-b border-transparent bg-ivory/80 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <Link
          href="/#home"
          className="group flex items-center gap-3 focus-visible:rounded-full"
          aria-label={`${clinicConfig.brand.clinicName} — Home`}
        >
          <BrandMark className="transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-[1.32rem] font-semibold tracking-tight text-navy sm:text-[1.45rem]">
              {clinicConfig.brand.clinicName}
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-teal">
              {clinicConfig.doctor.qualificationShort} · {clinicConfig.brand.city}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          {clinicConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative py-1 text-[13px] font-medium tracking-[0.02em] text-navy/80 transition-colors hover:text-navy after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-champagne after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => openBooking()}
            className="group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[13px] font-medium text-ivory transition-all hover:bg-navy-soft"
          >
            Book Appointment
            <ArrowUpRight className="h-3.5 w-3.5 text-champagne transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/12 bg-surface/80 text-navy transition-colors hover:border-navy/25 lg:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Expandable Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy/10 bg-ivory lg:hidden"
          >
            <nav
              className="mx-auto max-w-7xl px-5 pb-8 pt-4 sm:px-8"
              aria-label="Mobile navigation"
            >
              <ul className="divide-y divide-navy/8">
                {clinicConfig.navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-3.5 font-display text-2xl font-medium text-navy transition-colors hover:text-teal"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-champagne-deep" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBooking();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-ivory"
                >
                  <MessageCircle className="h-4 w-4 text-champagne" />
                  Book Appointment on WhatsApp
                </button>
                <a
                  href={buildTelUrl()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-navy/15 bg-surface px-6 py-3 text-sm font-medium text-navy"
                >
                  <Phone className="h-4 w-4 text-teal" />
                  Call {clinicConfig.contact.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
