"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/content/catalog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { P } from "@/components/ui/Placeholder";

export function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const n = testimonials.length;

  const go = useCallback((d: number) => { setDir(d); setI((v) => (v + d + n) % n); }, [n]);

  useEffect(() => {
    if (paused || reduce || !n) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [paused, reduce, go, n]);

  if (!n) return null; // hidden until genuine reviews are added
  const t = testimonials[i];
  const next = testimonials[(i + 1) % n];

  return (
    <section className="bg-frost py-24 md:py-32" aria-labelledby="t-title">
      <div className="wrap">
        <SectionHeading
          title={<span id="t-title">What our customers say</span>}
          lede="Reviews from homeowners and businesses we work with."
        />

        <div
          className="mt-14 grid gap-4 lg:grid-cols-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
        >
          <div className="relative min-h-[380px] overflow-hidden rounded-3xl bg-white p-8 md:p-12 lg:col-span-8">
            <Quote aria-hidden className="absolute right-8 top-8 size-20 text-mist" strokeWidth={1} />
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={i}
                custom={dir}
                initial={{ opacity: 0, x: 30 * dir }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 * dir }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                className="relative flex h-full flex-col"
              >
                <Stars n={t.rating} />
                <blockquote className="heading mt-8 max-w-3xl text-pretty text-[clamp(1.35rem,2.4vw,2rem)] leading-snug text-navy">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-navy text-white">
                    {t.name.replace(/[[\]]/g, "").charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold text-navy"><P>{t.name}</P></span>
                    <span className="block text-sm text-slate"><P>{t.role}</P></span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4">
            <button
              onClick={() => go(1)}
              className="group relative flex-1 overflow-hidden rounded-3xl border border-line bg-white/60 p-8 text-left transition-colors hover:bg-white"
              aria-label="Show next testimonial"
            >
              <span className="text-sm text-slate">Up next</span>
              <p className="mt-4 line-clamp-4 text-slate/90">{next.quote}</p>
              <span className="mt-6 block font-medium text-navy"><P>{next.name}</P></span>
            </button>
            <div className="flex items-center justify-between rounded-3xl bg-navy p-4 text-white">
              <div className="flex gap-1.5 pl-3" role="tablist" aria-label="Choose testimonial">
                {testimonials.map((_, k) => (
                  <button
                    key={k}
                    role="tab"
                    aria-selected={k === i}
                    aria-label={`Testimonial ${k + 1}`}
                    onClick={() => { setDir(k > i ? 1 : -1); setI(k); }}
                    className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-8 bg-cyan" : "w-3 bg-white/25 hover:bg-white/50"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10">
                  <ChevronLeft className="size-5" />
                </button>
                <button onClick={() => go(1)} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full bg-white text-navy transition-transform hover:scale-105">
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-1" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, k) => (
        <Star key={k} aria-hidden className={`size-5 ${k < n ? "fill-amber-400 text-amber-400" : "text-line"}`} />
      ))}
    </div>
  );
}
