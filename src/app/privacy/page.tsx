import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { clinicConfig } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Privacy Information",
  description: `Privacy and appointment enquiry information for ${clinicConfig.brand.clinicName}, Varanasi.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <section className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-teal"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        <p className="eyebrow mt-8">Privacy &amp; Transparency</p>
        <h1 className="mt-3 font-display text-[2.6rem] font-medium leading-tight text-navy sm:text-[3.2rem]">
          Privacy Information
        </h1>

        <div className="mt-8 space-y-8 rounded-[1.8rem] border border-navy/10 bg-surface p-7 text-sm leading-[1.85] text-slate-ink shadow-[var(--shadow-card)] sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-medium text-navy">
              Appointment Enquiries via WhatsApp
            </h2>
            <p className="mt-2">
              This website does not store your name, preferred date, preferred
              time, or any medical history on a server or database. When you
              complete the appointment enquiry dialog, your browser simply
              prepares a pre-filled text message and opens WhatsApp only after
              you submit the form. Any communication you choose to send occurs
              directly between you and {clinicConfig.brand.clinicName} through
              WhatsApp and is subject to WhatsApp&rsquo;s privacy policies.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-navy">
              No Sensitive Medical Data Collection
            </h2>
            <p className="mt-2">
              Please avoid sharing detailed medical history, diagnostic reports,
              or sensitive personal information through initial online messages.
              Clinical assessments are conducted directly during your in-person
              consultation.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-navy">
              Educational Information Notice
            </h2>
            <p className="mt-2">
              Content published on this website — including overviews of braces,
              Invisalign, dental implants, and dental laser treatments — is for
              general informational purposes only. Treatment suitability,
              timelines, and fees are determined solely by clinical evaluation.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-navy">
              External Links &amp; Contact
            </h2>
            <p className="mt-2">
              This site includes external links to WhatsApp and Google Maps for
              convenience. For questions about this website or your clinic
              appointment, please call {clinicConfig.contact.phoneDisplay}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
