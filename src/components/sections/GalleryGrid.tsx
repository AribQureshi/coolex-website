"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { images, type ImageKey } from "@/content/images";
import { projectPhotos } from "@/content/catalog";
import { SmartImage } from "@/components/ui/SmartImage";

type Cat = (typeof projectPhotos)[number]["cat"];
const items = projectPhotos.map((p, i) => ({ key: p.image as ImageKey, cat: p.cat, caption: p.caption, tall: i % 3 !== 1 }));
const cats: ("All" | Cat)[] = ["All", "Retail", "Offices", "On site"];

export function GalleryGrid() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo(() => (cat === "All" ? items : items.filter((i) => i.cat === cat)), [cat]);

  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [open, step]);

  const current = open !== null ? images[list[open].key] : null;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter gallery" className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`relative h-10 shrink-0 rounded-full px-4 text-[15px] font-medium transition-colors ${cat === c ? "text-white" : "border border-line bg-white text-navy hover:border-navy/30"}`}
            >
              {cat === c && <motion.span layoutId="gal-chip" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        <AnimatePresence mode="popLayout">
          {list.map((it, i) => {
            const img = images[it.key];
            return (
              <motion.li
                layout
                key={it.key}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="break-inside-avoid"
              >
                <button
                  onClick={() => setOpen(i)}
                  className={`group relative block w-full overflow-hidden rounded-2xl bg-mist ${it.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
                  aria-label={`Open image: ${img.alt}`}
                >
                  <SmartImage src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105" />
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35" />
                  <span className="glass absolute right-4 top-4 grid size-10 place-items-center rounded-full text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="size-4" aria-hidden />
                  </span>
                  <span className="absolute bottom-4 left-4 translate-y-2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-navy opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {it.cat}
                  </span>
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm md:p-12"
            onClick={() => setOpen(null)}
          >
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full max-h-[82vh] w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-sm text-white/70">
              {current.alt} <span className="tabular text-white/40">· {open + 1}/{list.length}</span>
            </p>
            <button autoFocus onClick={() => setOpen(null)} aria-label="Close viewer" className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="size-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous image" className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-6">
              <ChevronLeft className="size-6" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next image" className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-6">
              <ChevronRight className="size-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
