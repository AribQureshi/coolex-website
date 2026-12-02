"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { Building2, CheckCircle2, ChevronLeft, Factory, Home, Loader2, Send, Store, Hotel } from "lucide-react";
import { services } from "@/content/services";
import { products } from "@/content/catalog";
import { Icon } from "@/components/ui/Icon";
import { Button, ButtonLink } from "@/components/ui/Button";
import { LIMITS, clean, looksLikeBot, submitEnquiry, validate, type Enquiry, type Errors } from "@/lib/enquiry";
import { Field, inputClass } from "./Field";

const properties = [
  { label: "Apartment / villa", icon: Home },
  { label: "Office", icon: Building2 },
  { label: "Shop / showroom", icon: Store },
  { label: "Hotel / hospital", icon: Hotel },
  { label: "Factory / warehouse", icon: Factory },
];
const timelines = ["As soon as possible", "Within a month", "1–3 months", "Just exploring"];
const steps = ["Service", "Property", "Your details"];
const productService: Record<string, string> = {
  vrv: "Customised Solutions",
  cassette: "Professional Installation",
  ductable: "Professional Installation",
  ahu: "Central AC & Chilled Water Systems",
  split: "Professional Installation",
  tower: "Professional Installation",
};

export function QuoteWizard() {
  const uid = useId();
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [data, setData] = useState<Enquiry>(() => {
    // Pre-select from ?product= or ?service= links
    const prod = products.find((p) => p.kind === params.get("product"));
    const svc = services.find((s) => s.slug === params.get("service"));
    return {
      name: "", phone: "", email: "", location: "", message: "",
      property: "", units: clean(params.get("units"), LIMITS.units), timeline: "", source: "quote",
      product: prod?.name ?? "",
      service: svc?.title ?? (prod ? productService[prod.kind] : ""),
    };
  });
  const [errors, setErrors] = useState<Errors>({});
  const [trap, setTrap] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [channel, setChannel] = useState<"endpoint" | "whatsapp">("endpoint");
  const [serverError, setServerError] = useState("");


  const update = (patch: Partial<Enquiry>) => {
    setData((d) => ({ ...d, ...patch }));
    setErrors((e) => { const n = { ...e }; Object.keys(patch).forEach((k) => delete n[k as keyof Enquiry]); return n; });
  };

  const go = (n: number) => { setDir(n > step ? 1 : -1); setStep(n); window.scrollTo({ top: document.getElementById("quote")?.offsetTop ? (document.getElementById("quote")!.offsetTop - 100) : 0, behavior: "smooth" }); };

  function next() {
    if (step === 0 && !data.service) return setErrors({ service: "Choose a service to continue." });
    if (step === 1 && !data.property) return setErrors({ property: "Choose the type of property." });
    go(step + 1);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { document.getElementById(`${uid}-${first}`)?.focus(); return; }
    if (looksLikeBot(trap, startedAt)) {
      setStatus("sent"); // look successful to the bot, send nothing
      return;
    }
    setStatus("sending");
    const res = await submitEnquiry(data);
    if (res.ok) { setChannel(res.channel); setStatus("sent"); }
    else { setServerError(res.error); setStatus("error"); }
  }

  const id = (k: string) => `${uid}-${k}`;
  const aria = (k: keyof Enquiry) => ({ id: id(k), "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `${id(k)}-error` : undefined });

  if (status === "sent") {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} role="status" className="flex flex-col items-center py-12 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 className="size-8" aria-hidden /></span>
        <h2 className="heading mt-6 text-3xl text-navy">{channel === "whatsapp" ? "Your quote request is ready in WhatsApp" : "Quote request received"}</h2>
        <p className="mt-3 max-w-md text-slate">
          {channel === "whatsapp"
            ? "We've opened WhatsApp with your request filled in. Tap send to reach our team."
            : `Thank you, ${data.name.split(" ")[0]}. We'll call you on ${data.phone} to arrange a site survey.`}
        </p>
        <ButtonLink href="/" variant="outline" className="mt-8">Back to home</ButtonLink>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <ol className="grid grid-cols-3 gap-3" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}>
            <div className="h-1 overflow-hidden rounded-full bg-mist">
              <motion.div className="h-full bg-electric" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
            </div>
            <p className={`mt-3 text-sm ${i === step ? "font-semibold text-navy" : "text-steel"}`}>
              <span className="tabular">{i + 1}.</span> {s}
            </p>
          </li>
        ))}
      </ol>

      <form noValidate onSubmit={step === 2 ? submit : (e) => { e.preventDefault(); next(); }} className="relative mt-10">
        {/* Honeypot: hidden from people, tempting to bots */}
        <div aria-hidden className="absolute -left-[9999px]">
          <label>Company website<input tabIndex={-1} autoComplete="off" value={trap} onChange={(ev) => setTrap(ev.target.value)} /></label>
        </div>
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 * dir }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && (
              <fieldset>
                <legend className="heading text-2xl text-navy">What do you need?</legend>
                {data.product && <p className="mt-2 text-slate">Product of interest: <strong className="text-navy">{data.product}</strong></p>}
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {services.map((s) => {
                    const on = data.service === s.title;
                    return (
                      <label key={s.slug} className={`group relative flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${on ? "border-electric bg-electric/5 shadow-[0_0_0_3px_rgb(22_119_184/0.12)]" : "border-line hover:border-navy/30"}`}>
                        <input type="radio" name="service" value={s.title} checked={on} onChange={() => update({ service: s.title })} className="sr-only" />
                        <span className={`grid size-11 shrink-0 place-items-center rounded-lg transition-colors ${on ? "bg-electric text-white" : "bg-mist text-electric"}`}>
                          <Icon name={s.icon} className="size-5" />
                        </span>
                        <span className="font-medium leading-snug text-navy">{s.title}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.service && <p role="alert" className="mt-4 text-sm text-red-600">{errors.service}</p>}
              </fieldset>
            )}

            {step === 1 && (
              <div className="grid gap-8">
                <fieldset>
                  <legend className="heading text-2xl text-navy">Tell us about the property</legend>
                  <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
                    {properties.map((p) => {
                      const on = data.property === p.label;
                      return (
                        <label key={p.label} className={`flex cursor-pointer flex-col items-center gap-3 rounded-xl border p-5 text-center transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${on ? "border-electric bg-electric/5 shadow-[0_0_0_3px_rgb(22_119_184/0.12)]" : "border-line hover:border-navy/30"}`}>
                          <input type="radio" name="property" value={p.label} checked={on} onChange={() => update({ property: p.label })} className="sr-only" />
                          <p.icon className={`size-7 ${on ? "text-electric" : "text-slate"}`} strokeWidth={1.6} aria-hidden />
                          <span className="text-sm font-medium text-navy">{p.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.property && <p role="alert" className="mt-4 text-sm text-red-600">{errors.property}</p>}
                </fieldset>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id={id("units")} label="Number of rooms / units, or area" optional>
                    <input id={id("units")} maxLength={LIMITS.units} className={`${inputClass()} h-12`} value={data.units} onChange={(e) => update({ units: e.target.value })} placeholder="E.g. 3 bedrooms, or 2,500 sq ft" />
                  </Field>
                  <Field id={id("timeline")} label="When do you need it?" optional>
                    <select id={id("timeline")} className={`${inputClass()} h-12`} value={data.timeline} onChange={(e) => update({ timeline: e.target.value })}>
                      <option value="">Select timeline</option>
                      {timelines.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                </div>
              </div>
            )}

            {step === 2 && (
              <fieldset className="grid gap-5 sm:grid-cols-2">
                <legend className="heading mb-6 text-2xl text-navy">Where should we send your quote?</legend>
                <Field id={id("name")} label="Full name" error={errors.name}>
                  <input {...aria("name")} maxLength={LIMITS.name} className={`${inputClass(!!errors.name)} h-12`} autoComplete="name" value={data.name} onChange={(e) => update({ name: e.target.value })} />
                </Field>
                <Field id={id("phone")} label="Mobile number" error={errors.phone}>
                  <input {...aria("phone")} maxLength={LIMITS.phone} type="tel" inputMode="tel" autoComplete="tel" className={`${inputClass(!!errors.phone)} h-12 tabular`} value={data.phone} onChange={(e) => update({ phone: e.target.value })} />
                </Field>
                <Field id={id("email")} label="Email" optional error={errors.email}>
                  <input {...aria("email")} maxLength={LIMITS.email} type="email" autoComplete="email" className={`${inputClass(!!errors.email)} h-12`} value={data.email} onChange={(e) => update({ email: e.target.value })} />
                </Field>
                <Field id={id("location")} label="Site location" error={errors.location}>
                  <input {...aria("location")} maxLength={LIMITS.location} autoComplete="address-level2" className={`${inputClass(!!errors.location)} h-12`} value={data.location} onChange={(e) => update({ location: e.target.value })} placeholder="Area, city" />
                </Field>
                <div className="sm:col-span-2">
                  <Field id={id("message")} label="Anything else we should know?" optional error={errors.message}>
                    <textarea {...aria("message")} maxLength={LIMITS.message} rows={4} className={`${inputClass(!!errors.message)} resize-y py-3`} value={data.message} onChange={(e) => update({ message: e.target.value })} placeholder="Existing units, ceiling type, preferred brand, access constraints…" />
                  </Field>
                </div>
                <div className="rounded-xl bg-frost p-5 text-sm text-slate sm:col-span-2">
                  <span className="font-semibold text-navy">Summary: </span>
                  {data.service}{data.product && ` · ${data.product}`}{data.property && ` · ${data.property}`}{data.units && ` · ${data.units}`}{data.timeline && ` · ${data.timeline}`}
                </div>
                {status === "error" && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:col-span-2">{serverError}</p>}
              </fieldset>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
          {step > 0 ? (
            <Button type="button" variant="outline" onClick={() => go(step - 1)}>
              <ChevronLeft className="size-4" aria-hidden /> Back
            </Button>
          ) : <span />}
          {step < 2 ? (
            <Button type="submit" size="lg">Continue</Button>
          ) : (
            <Button type="submit" size="lg" disabled={status === "sending"}>
              {status === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-[18px]" aria-hidden />}
              {status === "sending" ? "Sending…" : "Request my quote"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
