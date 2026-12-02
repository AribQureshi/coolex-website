"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Plus } from "lucide-react";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q}>
            <h3>
              <button
                onClick={() => setOpen(on ? null : i)}
                aria-expanded={on}
                aria-controls={`faq-${i}`}
                id={`faq-btn-${i}`}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-navy"
              >
                {f.q}
                <Plus className={`size-5 shrink-0 text-electric transition-transform duration-300 ${on ? "rotate-45" : ""}`} aria-hidden />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`faq-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`max-w-2xl pb-6 leading-relaxed ${f.a.startsWith("[") ? "text-amber-800" : "text-slate"}`}>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
