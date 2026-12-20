import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { clinicConfig } from "@/config/clinic";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface WhatsAppEnquiryInput {
  name?: string;
  treatment?: string;
  preferredDate?: string;
  preferredTime?: string;
  customMessage?: string;
}

/**
 * Formats an optional ISO date string (YYYY-MM-DD) into a readable date.
 */
export function formatDisplayDate(isoDate?: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/**
 * Builds the exact URL-encoded WhatsApp message required for consultation requests.
 */
export function buildWhatsAppMessage(input: WhatsAppEnquiryInput = {}): string {
  if (input.customMessage) return input.customMessage;

  const clinicName = clinicConfig.brand.clinicName;
  const parts: string[] = [
    `Hello, I would like to request a consultation at ${clinicName}.`,
  ];

  const cleanName = input.name?.trim();
  if (cleanName) {
    parts.push(`My name is ${cleanName}.`);
  }

  const cleanTreatment = input.treatment?.trim();
  if (cleanTreatment) {
    parts.push(`I am interested in ${cleanTreatment}.`);
  }

  const cleanDate = formatDisplayDate(input.preferredDate?.trim());
  const cleanTime = input.preferredTime?.trim();
  if (cleanDate && cleanTime) {
    parts.push(`My preferred date is ${cleanDate} around ${cleanTime}.`);
  } else if (cleanDate) {
    parts.push(`My preferred date is ${cleanDate}.`);
  } else if (cleanTime) {
    parts.push(`My preferred time is ${cleanTime}.`);
  }

  parts.push("Please let me know the available appointments.");
  return parts.join(" ");
}

/**
 * Builds a verified wa.me URL with properly URL-encoded enquiry text.
 */
export function buildWhatsAppUrl(input: WhatsAppEnquiryInput = {}): string {
  const message = buildWhatsAppMessage(input);
  return `https://wa.me/${clinicConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

/**
 * Builds a direct click-to-call URL.
 */
export function buildTelUrl(): string {
  return `tel:${clinicConfig.contact.phoneHref}`;
}
