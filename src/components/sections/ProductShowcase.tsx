"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Check } from "lucide-react";
import { products } from "@/content/catalog";
import { ProductArt } from "@/components/products/ProductArt";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProductShowcase() {
  const [active, setActive] = useState(0);
  const p = products[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % products.length); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a - 1 + products.length) % products.length); }
  };

  return (
    <section className="bg-mist py-24 md:py-32" aria-labelledby="products-title">
      <div className="wrap">
        <SectionHeading
          title={<span id="products-title">The right system for every space</span>}
          lede="As an authorised Daikin dealer that also supplies other leading brands, we help you choose on capacity, efficiency and running cost."
          action={<ButtonLink href="/products" variant="outline">Compare all products</ButtonLink>}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Product types"
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {products.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={item.kind}
                  role="tab"
                  id={`tab-${item.kind}`}
                  aria-selected={on}
                  aria-controls="product-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative shrink-0 rounded-xl px-5 py-4 text-left transition-colors duration-300 lg:px-6 lg:py-5 ${
                    on ? "text-white" : "bg-white/60 text-navy hover:bg-white"
                  }`}
                >
                  {on && (
                    <motion.span layoutId="product-tab" className="absolute inset-0 rounded-xl bg-navy" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                  )}
                  <span className="relative flex items-center justify-between gap-6">
                    <span className="heading whitespace-nowrap text-lg">{item.name}</span>
                    <span className={`hidden text-sm xl:inline ${on ? "text-white/60" : "text-slate"}`}>{item.type}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="product-panel"
            role="tabpanel"
            aria-labelledby={`tab-${p.kind}`}
            className="relative overflow-hidden rounded-3xl bg-white lg:col-span-8"
          >
            <div className="grid md:grid-cols-2">
              <div className="relative flex aspect-[4/3] items-center justify-center bg-[radial-gradient(120%_90%_at_50%_30%,#ffffff_0%,#eef2f7_60%,#dfe6ef_100%)] p-8 md:aspect-auto md:min-h-[440px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={p.kind}
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.5, ease }}
                    className="w-full max-w-[380px]"
                  >
                    <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                      <ProductArt kind={p.kind} className="w-full drop-shadow-sm" />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={p.kind}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.45, ease }}
                  className="flex flex-col p-8 md:p-10"
                >
                  <h3 className="heading text-3xl text-navy">{p.name}</h3>
                  <p className="mt-4 leading-relaxed text-slate">{p.summary}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-6 text-sm">
                    <div>
                      <dt className="text-slate">System type</dt>
                      <dd className="mt-1 font-semibold text-navy">{p.type}</dd>
                    </div>
                    <div>
                      <dt className="text-slate">Best for</dt>
                      <dd className="mt-1 font-semibold text-navy">{p.bestFor}</dd>
                    </div>
                  </dl>
                  <ul className="mt-6 space-y-2.5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5 text-[15px] text-navy">
                        <Check className="size-4 text-electric" aria-hidden /> {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <ButtonLink href={`/quote?product=${p.kind}`}>Enquire about {p.name.replace(/^Daikin /, "")}</ButtonLink>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
