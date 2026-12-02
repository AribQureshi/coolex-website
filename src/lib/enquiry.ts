import { site } from "@/config/site";
import { whatsappLink } from "./contact";

export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
  /** Extra fields from the quote wizard */
  property?: string;
  units?: string;
  timeline?: string;
  product?: string;
  source: "contact" | "quote" | "service";
};

export type Errors = Partial<Record<keyof Enquiry, string>>;

/** Maximum lengths for every field, enforced in the inputs and again before sending. */
export const LIMITS = { name: 80, phone: 20, email: 120, location: 120, message: 1000, units: 120, short: 80 } as const;

/** Strip control characters and trim to a safe length. */
export const clean = (v: string | undefined | null, max: number = LIMITS.short) =>
  (v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").slice(0, max);

/** Spam guard: a person needs a few seconds to fill a form; bots submit instantly. */
export const MIN_FILL_MS = 2000;
export const looksLikeBot = (honeypot: string, startedAt: number) =>
  honeypot.trim() !== "" || Date.now() - startedAt < MIN_FILL_MS;

function sanitise(e: Enquiry): Enquiry {
  return {
    ...e,
    name: clean(e.name, LIMITS.name),
    phone: clean(e.phone, LIMITS.phone),
    email: clean(e.email, LIMITS.email),
    service: clean(e.service, LIMITS.short),
    location: clean(e.location, LIMITS.location),
    message: clean(e.message, LIMITS.message),
    property: clean(e.property, LIMITS.short),
    units: clean(e.units, LIMITS.units),
    timeline: clean(e.timeline, LIMITS.short),
    product: clean(e.product, LIMITS.short),
  };
}

export function validate(e: Enquiry): Errors {
  const errors: Errors = {};
  if (e.name.trim().length < 2) errors.name = "Enter your full name.";
  const digits = e.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) errors.phone = "Enter a valid 10-digit mobile number.";
  if (e.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim()))
    errors.email = "Enter a valid email address, or leave it blank.";
  if (!e.service) errors.service = "Choose the service you need.";
  if (e.location.trim().length < 2) errors.location = "Enter your area or city.";
  if (e.message.length > 1000) errors.message = "Keep the message under 1,000 characters.";
  return errors;
}

export function formatForWhatsApp(e: Enquiry) {
  const lines = [
    `Hello ${site.name}, I'd like ${e.source === "quote" ? "a quotation" : "to make an enquiry"}.`,
    "",
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    e.email && `Email: ${e.email}`,
    `Service: ${e.service}`,
    e.product && `Product: ${e.product}`,
    e.property && `Property: ${e.property}`,
    e.units && `Units / size: ${e.units}`,
    e.timeline && `Timeline: ${e.timeline}`,
    `Location: ${e.location}`,
    e.message && `Details: ${e.message}`,
  ];
  return lines.filter((l) => l !== undefined && l !== "").join("\n").replace(/^(.*)\n/, "$1\n\n");
}

export type SubmitResult = { ok: true; channel: "endpoint" | "whatsapp" } | { ok: false; error: string };

/**
 * Sends to `site.formEndpoint` when configured; otherwise hands the enquiry
 * to WhatsApp with every field pre-filled so no lead is ever lost.
 */
export async function submitEnquiry(raw: Enquiry): Promise<SubmitResult> {
  const e = sanitise(raw);
  if (site.formEndpoint) {
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...e, submittedAt: new Date().toISOString(), page: location.href }),
      });
      if (!res.ok) throw new Error(String(res.status));
      return { ok: true, channel: "endpoint" };
    } catch {
      return {
        ok: false,
        error: "Your enquiry couldn't be sent. Check your connection and try again, or reach us on WhatsApp or by phone.",
      };
    }
  }

  window.open(whatsappLink(formatForWhatsApp(e)), "_blank", "noopener,noreferrer");
  return { ok: true, channel: "whatsapp" };
}
