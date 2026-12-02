"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Building2, Home, Sofa, Store, Sun, SunDim, SunMedium, Users, UtensilsCrossed } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Rough AC capacity guide. Rules of thumb for Mumbai's climate:
 * sq ft per tonne by space type, adjusted for sun, top floor and occupancy.
 * Always presented as an estimate; the site survey decides the real capacity.
 */
const spaces = [
  { key: "bedroom", label: "Bedroom", icon: Home, sqftPerTon: 120, basePeople: 2 },
  { key: "living", label: "Living room", icon: Sofa, sqftPerTon: 110, basePeople: 4 },
  { key: "office", label: "Office", icon: Building2, sqftPerTon: 100, basePeople: 0 },
  { key: "shop", label: "Shop / showroom", icon: Store, sqftPerTon: 85, basePeople: 0 },
  { key: "restaurant", label: "Restaurant", icon: UtensilsCrossed, sqftPerTon: 65, basePeople: 0 },
] as const;

const sunLevels = [
  { key: "low", label: "Shaded", icon: SunDim, factor: 0.95 },
  { key: "medium", label: "Some sun", icon: SunMedium, factor: 1 },
  { key: "high", label: "Strong sun", icon: Sun, factor: 1.12 },
] as const;

const PER_PERSON_TR = 0.05; // ≈ 600 BTU/h per occupant

function estimate(area: number, space: (typeof spaces)[number], sun: number, topFloor: boolean, people: number) {
  let tr = area / space.sqftPerTon;
  tr *= sun;
  if (topFloor) tr *= 1.1;
  tr += Math.max(0, people - space.basePeople) * PER_PERSON_TR;
  return Math.max(0.75, Math.ceil(tr * 2) / 2); // round up to the nearest 0.5 TR
}

function recommend(tr: number, spaceKey: string) {
  const home = spaceKey === "bedroom" || spaceKey === "living";
  if (home && tr <= 2.5) return { system: "Inverter split AC", detail: "One wall-mounted split unit sized for the room." };
  if (home) return { system: "Ductable or multiple splits", detail: "A concealed ductable unit, or two split units for even cooling." };
  if (tr <= 4) return { system: "Ceiling cassette", detail: "One or two cassettes for even, discreet airflow." };
  if (tr <= 12) return { system: "Cassettes or ductable units", detail: "Several cassettes, or ductable units with grilles." };
  return { system: "VRV / chilled water system", detail: "A central system with individual zone control." };
}

export function TonnageCalculator() {
  const uid = useId();
  const [area, setArea] = useState(180);
  const [spaceKey, setSpaceKey] = useState<(typeof spaces)[number]["key"]>("bedroom");
  const [sunKey, setSunKey] = useState<(typeof sunLevels)[number]["key"]>("medium");
  const [topFloor, setTopFloor] = useState(false);
  const [people, setPeople] = useState(2);

  const space = spaces.find((s) => s.key === spaceKey)!;
  const sun = sunLevels.find((s) => s.key === sunKey)!;
  const tr = useMemo(() => estimate(area, space, sun.factor, topFloor, people), [area, space, sun, topFloor, people]);
  const rec = recommend(tr, spaceKey);
  const maxArea = spaceKey === "bedroom" ? 600 : spaceKey === "living" ? 1200 : 10000;

  const service = tr > 12 ? "customised-solutions" : "professional-installation";
  const quoteHref = `/quote?service=${service}&units=${encodeURIComponent(`${area} sq ft ${space.label.toLowerCase()} (estimate ${tr} TR)`)}`;

  return (
    <section id="ac-calculator" className="scroll-mt-24 bg-frost py-24 md:py-32" aria-labelledby={`${uid}-title`}>
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id={`${uid}-title`} className="heading text-balance text-[clamp(2rem,4.2vw,3.5rem)] text-navy md:col-span-7">
            What size AC does your space need?
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-slate md:col-span-5">
            Get a quick estimate in tonnes (TR). Our site survey confirms the exact capacity before we quote.
          </p>
        </div>

        <div className="mt-14 grid overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-50px_rgb(10_27_56/0.45)] lg:grid-cols-12">
          {/* Inputs */}
          <div className="grid gap-9 p-7 md:p-10 lg:col-span-7">
            <fieldset>
              <legend className="text-sm font-semibold text-navy">Type of space</legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {spaces.map((s) => {
                  const on = s.key === spaceKey;
                  return (
                    <label
                      key={s.key}
                      className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border px-2 py-4 text-center text-sm font-medium last:col-span-2 sm:last:col-span-1 transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${
                        on ? "border-navy bg-navy text-white" : "border-line text-navy hover:border-navy/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`${uid}-space`}
                        className="sr-only"
                        checked={on}
                        onChange={() => {
                          setSpaceKey(s.key);
                          if (s.key === "bedroom") { setArea(180); setPeople(2); }
                          else if (s.key === "living") { setArea(320); setPeople(4); }
                          else { setArea(1200); setPeople(15); }
                        }}
                      />
                      <s.icon className={`size-5 ${on ? "text-cyan" : "text-electric"}`} strokeWidth={1.7} aria-hidden />
                      {s.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor={`${uid}-area`} className="text-sm font-semibold text-navy">Floor area</label>
                <span className="tabular text-sm text-slate">
                  <input
                    type="number"
                    inputMode="numeric"
                    aria-label="Floor area in square feet"
                    min={50}
                    max={maxArea}
                    value={area}
                    onChange={(e) => setArea(Math.min(maxArea, Math.max(0, Number(e.target.value) || 0)))}
                    className="w-20 rounded-md border border-line px-2 py-1 text-right font-semibold text-navy outline-none focus:border-electric"
                  />{" "}
                  sq ft
                </span>
              </div>
              <input
                id={`${uid}-area`}
                type="range"
                min={50}
                max={maxArea}
                step={10}
                value={Math.min(area, maxArea)}
                onChange={(e) => setArea(Number(e.target.value))}
                className="range mt-4 w-full"
                style={{ ["--fill" as string]: `${((Math.min(area, maxArea) - 50) / (maxArea - 50)) * 100}%` }}
              />
              <p className="mt-2 text-sm text-steel">Length × width, e.g. 12 ft × 15 ft = 180 sq ft. Assumes a standard 10 ft ceiling.</p>
            </div>

            <fieldset>
              <legend className="text-sm font-semibold text-navy">Sunlight on the room</legend>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {sunLevels.map((s) => {
                  const on = s.key === sunKey;
                  return (
                    <label
                      key={s.key}
                      className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric ${
                        on ? "border-navy bg-navy text-white" : "border-line text-navy hover:border-navy/30"
                      }`}
                    >
                      <input type="radio" name={`${uid}-sun`} className="sr-only" checked={on} onChange={() => setSunKey(s.key)} />
                      <s.icon className={`size-4 ${on ? "text-cyan" : "text-electric"}`} aria-hidden />
                      {s.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <span className="text-sm font-semibold text-navy" id={`${uid}-people-label`}>People usually in the space</span>
                <div className="mt-3 flex items-center gap-3" role="group" aria-labelledby={`${uid}-people-label`}>
                  <button type="button" aria-label="Fewer people" onClick={() => setPeople((p) => Math.max(1, p - 1))} className="grid size-11 place-items-center rounded-xl border border-line text-xl text-navy hover:border-navy/30">−</button>
                  <span className="flex min-w-14 items-center justify-center gap-1.5 text-lg font-semibold tabular text-navy">
                    <Users className="size-4 text-electric" aria-hidden /> {people}
                  </span>
                  <button type="button" aria-label="More people" onClick={() => setPeople((p) => Math.min(200, p + 1))} className="grid size-11 place-items-center rounded-xl border border-line text-xl text-navy hover:border-navy/30">+</button>
                </div>
              </div>
              <label className="flex cursor-pointer items-center gap-3 self-end rounded-xl border border-line px-4 py-3 text-sm font-medium text-navy has-[:checked]:border-navy">
                <input type="checkbox" checked={topFloor} onChange={(e) => setTopFloor(e.target.checked)} className="size-5 accent-[var(--color-navy)]" />
                Top floor or roof above
              </label>
            </div>
          </div>

          {/* Result */}
          <div className="relative isolate flex flex-col justify-between gap-10 overflow-hidden bg-ink p-7 text-white md:p-10 lg:col-span-5" aria-live="polite">
            <div aria-hidden className="isobars absolute inset-0 -z-10" />
            <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-cyan/20 blur-3xl" />
            <div>
              <p className="text-sm text-white/60">Estimated capacity</p>
              <p className="mt-3 flex items-baseline gap-3">
                <span className="display text-[clamp(4.5rem,9vw,7rem)] text-white"><AnimatedNumber value={tr} /></span>
                <span className="wide text-2xl font-semibold text-cyan">TR</span>
              </p>
              <Gauge value={tr} />
              <div className="mt-8 border-t border-white/12 pt-6">
                <p className="text-sm text-white/60">Suggested system</p>
                <p className="heading mt-1 text-2xl">{rec.system}</p>
                <p className="mt-2 text-white/70">{rec.detail}</p>
              </div>
            </div>
            <div className="grid gap-3">
              <ButtonLink href={quoteHref} size="lg">Get an exact quote</ButtonLink>
              <p className="text-xs leading-relaxed text-white/50">
                A rough guide for planning only. Insulation, ceiling height, glass and equipment all change the real load.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (reduce) { from.current = value; return; }
    const c = animate(from.current, value, { duration: 0.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setShown(v) });
    from.current = value;
    return () => c.stop();
  }, [value, reduce]);
  const v = reduce ? value : shown;
  return <span className="tabular">{v >= 10 ? Math.round(v) : (Math.round(v * 2) / 2).toFixed(1).replace(/\.0$/, "")}</span>;
}

/** Bar from 0.75 TR to 20+ TR on a log-ish scale, so small rooms still move it visibly. */
function Gauge({ value }: { value: number }) {
  const pct = Math.min(100, (Math.log(value / 0.75) / Math.log(30 / 0.75)) * 100);
  return (
    <div className="mt-6" aria-hidden>
      <div className="h-2 overflow-hidden rounded-full bg-white/12">
        <motion.div className="h-full rounded-full bg-gradient-to-r from-cyan to-white" animate={{ width: `${Math.max(4, pct)}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
      </div>
      <div className="mt-2 flex justify-between text-xs text-white/45 tabular">
        <span>Small room</span><span>Room</span><span>Floor</span><span>Building</span>
      </div>
    </div>
  );
}
