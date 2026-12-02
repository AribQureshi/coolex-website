"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { CheckCircle2, Loader2, RotateCcw, Send } from "lucide-react";
import { services } from "@/content/services";
import { LIMITS, looksLikeBot, submitEnquiry, validate, type Enquiry, type Errors } from "@/lib/enquiry";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "./Field";

const empty = (service = ""): Enquiry => ({
  name: "", phone: "", email: "", service, location: "", message: "", source: "contact",
});

export const serviceOptions = [...services.map((s) => s.title), "Not sure — need advice"];

export function EnquiryForm({
  defaultService = "", source = "contact", compact = false,
}: { defaultService?: string; source?: Enquiry["source"]; compact?: boolean }) {
  const uid = useId();
  const [data, setData] = useState<Enquiry>({ ...empty(defaultService), source });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [channel, setChannel] = useState<"endpoint" | "whatsapp">("endpoint");
  const [serverError, setServerError] = useState("");
  const [trap, setTrap] = useState("");
  const [startedAt] = useState(() => Date.now());

  const set = (k: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setData((d) => ({ ...d, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    if (looksLikeBot(trap, startedAt)) {
      setStatus("sent"); // look successful to the bot, send nothing
      return;
    }
    setStatus("sending");
    const res = await submitEnquiry(data);
    if (res.ok) {
      setChannel(res.channel);
      setStatus("sent");
    } else {
      setServerError(res.error);
      setStatus("error");
    }
  }

  const id = (k: string) => `${uid}-${k}`;
  const aria = (k: keyof Enquiry) => ({
    id: id(k),
    "aria-invalid": !!errors[k] || undefined,
    "aria-describedby": errors[k] ? `${id(k)}-error` : undefined,
  });

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            role="status"
            className="flex flex-col items-start gap-5 py-6"
          >
            <span className="grid size-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="size-7" aria-hidden />
            </span>
            <div>
              <h3 className="heading text-2xl text-navy">
                {channel === "whatsapp" ? "Your enquiry is ready in WhatsApp" : "Enquiry received"}
              </h3>
              <p className="mt-2 max-w-md text-slate">
                {channel === "whatsapp"
                  ? "We've opened WhatsApp with your details filled in. Tap send and our team will reply during working hours."
                  : `Thank you, ${data.name.split(" ")[0]}. Our team will call you on ${data.phone} during working hours to discuss next steps.`}
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => { setData({ ...empty(defaultService), source }); setStatus("idle"); }}
            >
              <RotateCcw className="size-4" aria-hidden /> Send another enquiry
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-5 sm:grid-cols-2"
            aria-label="Enquiry form"
          >
            {/* Honeypot — hidden from people, tempting to bots */}
            <div aria-hidden className="absolute -left-[9999px]">
              <label>Company website<input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
            </div>

            <Field id={id("name")} label="Full name" error={errors.name}>
              <input {...aria("name")} maxLength={LIMITS.name} className={`${inputClass(!!errors.name)} h-12`} autoComplete="name" value={data.name} onChange={set("name")} placeholder="Your name" />
            </Field>
            <Field id={id("phone")} label="Mobile number" error={errors.phone}>
              <input {...aria("phone")} maxLength={LIMITS.phone} className={`${inputClass(!!errors.phone)} h-12 tabular`} type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={set("phone")} placeholder="10-digit mobile" />
            </Field>
            <Field id={id("email")} label="Email" optional error={errors.email}>
              <input {...aria("email")} maxLength={LIMITS.email} className={`${inputClass(!!errors.email)} h-12`} type="email" autoComplete="email" value={data.email} onChange={set("email")} placeholder="you@example.com" />
            </Field>
            <Field id={id("location")} label="Area / city" error={errors.location}>
              <input {...aria("location")} maxLength={LIMITS.location} className={`${inputClass(!!errors.location)} h-12`} autoComplete="address-level2" value={data.location} onChange={set("location")} placeholder="Where is the site?" />
            </Field>
            <div className="sm:col-span-2">
              <Field id={id("service")} label="Service required" error={errors.service}>
                <select {...aria("service")} className={`${inputClass(!!errors.service)} h-12 appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%2355667e%22%20stroke-width=%222%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10`} value={data.service} onChange={set("service")}>
                  <option value="" disabled>Select a service</option>
                  {serviceOptions.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>
            {!compact && (
              <div className="sm:col-span-2">
                <Field id={id("message")} label="Message" optional error={errors.message} hint="Tell us about the space, number of units or the problem you're seeing.">
                  <textarea {...aria("message")} maxLength={LIMITS.message} rows={4} className={`${inputClass(!!errors.message)} resize-y py-3`} value={data.message} onChange={set("message")} placeholder="E.g. 3BHK apartment, or a 5,000 sq ft office floor" />
                </Field>
              </div>
            )}

            {status === "error" && (
              <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:col-span-2">{serverError}</p>
            )}

            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-steel">We use your details only to respond to this enquiry.</p>
              <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
                {status === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-[18px]" aria-hidden />}
                {status === "sending" ? "Sending…" : "Send enquiry"}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
