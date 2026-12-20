"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
  ArrowUpRight,
} from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import {
  buildTelUrl,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/utils";
import { useBooking } from "./BookingProvider";

const TREATMENT_OPTIONS = [
  "General Consultation",
  ...clinicConfig.treatments.map((t) => t.title),
];

const TIME_SLOTS = [
  "Morning (10:00 AM – 1:00 PM)",
  "Afternoon (1:00 PM – 4:30 PM)",
  "Evening (4:30 PM – 8:00 PM)",
];

export function BookingDialog() {
  const { isOpen, selectedTreatment, setSelectedTreatment, closeBooking } =
    useBooking();

  const [name, setName] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const minDate = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  const previewMessage = useMemo(
    () =>
      buildWhatsAppMessage({
        name: name || "[Your Name]",
        treatment: selectedTreatment || "General Consultation",
        preferredDate: preferredDate || undefined,
        preferredTime: preferredTime || undefined,
      }),
    [name, selectedTreatment, preferredDate, preferredTime]
  );

  useEffect(() => {
    if (!isOpen) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    setError("");
    setSubmitted(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeBooking();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen, closeBooking]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Please enter your name so the clinic can address your request.");
      nameInputRef.current?.focus();
      return;
    }

    setError("");
    const url = buildWhatsAppUrl({
      name: trimmedName,
      treatment: selectedTreatment || "General Consultation",
      preferredDate: preferredDate || undefined,
      preferredTime: preferredTime || undefined,
    });

    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-dialog-title"
          aria-describedby="booking-dialog-description"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            onClick={closeBooking}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-champagne/30 bg-ivory shadow-[var(--shadow-dialog)]"
          >
            {/* Top accent bar */}
            <div className="flex items-start justify-between gap-4 border-b border-navy/10 bg-surface px-6 py-5 sm:px-8 sm:py-6">
              <div>
                <p className="eyebrow mb-1.5">Appointment Enquiry</p>
                <h2
                  id="booking-dialog-title"
                  className="font-display text-3xl font-medium leading-tight text-navy"
                >
                  Request a Consultation
                </h2>
                <p
                  id="booking-dialog-description"
                  className="mt-1.5 text-sm leading-relaxed text-slate-ink"
                >
                  Share your details to compose a ready-to-send WhatsApp enquiry
                  for {clinicConfig.brand.clinicName}.
                </p>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy/10 text-navy transition-colors hover:border-navy/25 hover:bg-ivory-deep"
                aria-label="Close appointment dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7"
              noValidate
            >
              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-navy"
                  >
                    Your Name <span className="text-teal">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-navy/15 bg-surface px-4 py-3 text-sm text-navy placeholder:text-navy/40 transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "booking-name-error" : undefined}
                  />
                  {error && (
                    <p
                      id="booking-name-error"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}
                </div>

                {/* Preferred treatment */}
                <div>
                  <label
                    htmlFor="booking-treatment"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-navy"
                  >
                    Preferred Treatment
                  </label>
                  <select
                    id="booking-treatment"
                    name="treatment"
                    value={selectedTreatment}
                    onChange={(e) => setSelectedTreatment(e.target.value)}
                    className="w-full rounded-xl border border-navy/15 bg-surface px-4 py-3 text-sm text-navy transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                  >
                    {TREATMENT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Optional Date & Time */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy"
                    >
                      <Calendar className="h-3.5 w-3.5 text-teal" />
                      Preferred Date
                      <span className="font-normal normal-case tracking-normal text-navy/50">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="booking-date"
                      name="preferredDate"
                      type="date"
                      min={minDate}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl border border-navy/15 bg-surface px-4 py-3 text-sm text-navy transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy"
                    >
                      <Clock className="h-3.5 w-3.5 text-teal" />
                      Preferred Time
                      <span className="font-normal normal-case tracking-normal text-navy/50">
                        (optional)
                      </span>
                    </label>
                    <select
                      id="booking-time"
                      name="preferredTime"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full rounded-xl border border-navy/15 bg-surface px-4 py-3 text-sm text-navy transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                    >
                      <option value="">Flexible</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Live message preview */}
                <div className="rounded-2xl border border-champagne/35 bg-ivory-deep/75 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/65">
                    Message Preview
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-navy/85">
                    &ldquo;{previewMessage}&rdquo;
                  </p>
                </div>

                {/* Confirmation note */}
                <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-ink">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <p>
                    WhatsApp opens only when you click below. No details are
                    stored on this website, and your appointment is confirmed
                    only once the clinic replies with an available time.
                  </p>
                </div>

                {submitted && (
                  <div className="rounded-xl border border-teal/25 bg-teal-soft/70 px-4 py-3 text-xs leading-relaxed text-teal-deep">
                    WhatsApp has been opened in a new tab with your enquiry
                    message. If it did not open automatically, please check your
                    pop-up blocker or call{" "}
                    <a
                      href={buildTelUrl()}
                      className="font-semibold underline underline-offset-2"
                    >
                      {clinicConfig.contact.phoneDisplay}
                    </a>
                    .
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-ivory transition-all hover:bg-navy-soft"
                  >
                    <MessageCircle className="h-4 w-4 text-champagne" />
                    Continue to WhatsApp
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <a
                    href={buildTelUrl()}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/15 bg-surface px-5 py-3.5 text-sm font-medium text-navy transition-colors hover:border-teal/40 hover:text-teal"
                  >
                    <Phone className="h-4 w-4" />
                    Call Clinic
                  </a>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
