"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { images, type ImageKey } from "@/content/images";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stages: { key: ImageKey; label: string; note: string }[] = [
  { key: "fitoutCassettes", label: "During installation", note: "Cassette units fitted into the new ceiling while the store is still a site." },
  { key: "jewelleryStore", label: "Finished showroom", note: "The same store at opening: units flush in the ceiling, cool and quiet." },
];

/**
 * Fit-out to finished: switch between the two stages with a wipe.
 * Auto-advances once when scrolled into view; any click takes over.
 */
export function FitoutReveal() {
  const [i, setI] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched) return;
    const t = setInterval(() => setI((v) => (v + 1) % stages.length), 4500);
    return () => clearInterval(t);
  }, [touched]);

  const s = stages[i];
  const img = images[s.key];

  return (
    <section className="bg-ink py-24 text-white md:py-32" aria-labelledby="fitout-title">
      <div className="wrap">
        <SectionHeading
          tone="light"
          title={<span id="fitout-title">From bare ceiling to finished showroom</span>}
          lede="We work alongside interior teams so the air conditioning disappears into the design. Here is one retail fit-out, before and after."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-navy lg:col-span-9">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={s.key}
                initial={{ clipPath: "inset(0 0 0 100%)" }}
                animate={{ clipPath: "inset(0 0 0 0%)" }}
                exit={{ opacity: 1 }}
                transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-0"
              >
                <SmartImage src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 70vw, 100vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent" />
            <span className="glass absolute left-5 top-5 rounded-full px-3.5 py-1.5 text-sm font-medium">{s.label}</span>
          </div>

          <div className="lg:col-span-3">
            <div role="tablist" aria-label="Project stage" className="grid gap-3">
              {stages.map((st, k) => {
                const on = k === i;
                return (
                  <button
                    key={st.key}
                    role="tab"
                    aria-selected={on}
                    onClick={() => { setTouched(true); setI(k); }}
                    className={`relative overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-500 ${
                      on ? "border-cyan/60 bg-white/8" : "border-white/12 hover:border-white/30"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`grid size-7 place-items-center rounded-full text-sm font-semibold tabular ${on ? "bg-cyan text-ink" : "bg-white/10 text-white/70"}`}>{k + 1}</span>
                      <span className="font-semibold">{st.label}</span>
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-white/65">{st.note}</span>
                    {on && !touched && (
                      <motion.span
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-cyan"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 4.5, ease: "linear" }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
