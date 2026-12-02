"use client";

import { animate, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Check, Snowflake, Wind } from "lucide-react";
import { site } from "@/config/site";
import { images } from "@/content/images";
import { ButtonLink } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";

const OUTSIDE = 38;
const TARGET = 22;

const assurances = ["Serving since 2009", "2,500+ units installed", "PAN India service"];

/** Start the cool-down after the intro logo reveal, if it's playing. */
const introDelay = () =>
  typeof document !== "undefined" && document.documentElement.classList.contains("intro-seen") ? 0.5 : 1.6;

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [animated, setTemp] = useState(OUTSIDE);
  const temp = reduce ? TARGET : animated;
  const progress = (OUTSIDE - temp) / (OUTSIDE - TARGET);

  useEffect(() => {
    if (reduce) return;
    const c = animate(OUTSIDE, TARGET, {
      duration: 2.8,
      delay: introDelay(),
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (v) => setTemp(v),
    });
    return () => c.stop();
  }, [reduce]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="grain relative isolate overflow-hidden bg-ink text-white">
      {/* Background photo with parallax */}
      <motion.div style={reduce ? undefined : { y: bgY }} className="absolute inset-0 -z-20">
        <div className="absolute inset-0 animate-kenburns motion-reduce:animate-none">
          <SmartImage
            src={images.ductingCeiling.src}
            alt=""
            fill
            priority
            fade={false}
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
        </div>
      </motion.div>
      {/* Heat haze that clears as the room cools from 38° to 22° */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[5] bg-[radial-gradient(80%_75%_at_72%_45%,rgb(255_128_48/0.42),rgb(214_84_36/0.22)_45%,rgb(120_48_20/0.18)_80%)]"
        style={{ opacity: 1 - progress }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,var(--color-ink)_18%,rgb(6_18_41/0.82)_52%,rgb(11_31_63/0.55)_100%)]" />
      <div aria-hidden className="isobars absolute inset-0 -z-10" />
      <AirflowLines />

      <div className="wrap relative grid min-h-[100svh] items-center gap-14 pb-24 pt-36 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-32">
        <div className="lg:col-span-7 xl:pr-6">
          <p style={{ animationDelay: "var(--intro, 0ms)" }} className="animate-rise inline-flex items-center gap-2 rounded-full border border-cyan/35 bg-cyan/10 px-3.5 py-1.5 text-sm font-medium text-cyan">
            <BadgeCheck className="size-4" aria-hidden /> {site.dealer}, Mumbai
          </p>
          <h1
            style={{ animationDelay: "calc(var(--intro, 0ms) + 80ms)" }}
            className="animate-rise display mt-7 text-balance text-[clamp(2.75rem,6.4vw,5.5rem)]"
          >
            Daikin air conditioning, installed right since 2009.
          </h1>
          <p
            style={{ animationDelay: "calc(var(--intro, 0ms) + 260ms)" }}
            className="animate-rise mt-7 max-w-xl text-pretty text-lg leading-relaxed text-white/70 md:text-xl"
          >
            COOLEX delivers advanced, energy-efficient Daikin air conditioning for homes, businesses and
            industry: professional installation, maintenance contracts and long-term support.
          </p>
          <div
            style={{ animationDelay: "calc(var(--intro, 0ms) + 420ms)" }}
            className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="/quote" size="lg">Get a free quote</ButtonLink>
            <ButtonLink href="/#ac-calculator" size="lg" variant="outline-light">Find your AC size</ButtonLink>
          </div>
          <ul
            style={{ animationDelay: "calc(var(--intro, 0ms) + 600ms)" }}
            className="animate-rise mt-12 flex flex-col gap-3 text-[15px] text-white/65 sm:flex-row sm:flex-wrap sm:gap-x-7"
          >
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <Check className="size-4 text-cyan" aria-hidden /> {a}
              </li>
            ))}
          </ul>
        </div>

        <motion.div style={reduce ? undefined : { y: panelY }} className="lg:col-span-5">
          <Thermostat temp={temp} progress={progress} />
        </motion.div>
      </div>

      <ScrollCue />
    </section>
  );
}

/** Signature element: a live climate readout that pulls the room from 38° down to 22°. */
function Thermostat({ temp, progress }: { temp: number; progress: number }) {
  // Arc geometry
  const R = 118;
  const C = Math.PI * R; // half circle
  const warm = [255, 145, 77];
  const cool = [54, 209, 232];
  const mix = warm.map((w, i) => Math.round(w + (cool[i] - w) * progress));

  return (
    <div
      style={{ animationDelay: "calc(var(--intro, 0ms) + 300ms)" }}
      className="animate-rise relative mx-auto w-full max-w-[460px]"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] ring-1 ring-white/15">
        <SmartImage
          src={images.clTwinCassettes.src}
          alt={images.clTwinCassettes.alt}
          fill
          priority
          fade={false}
          sizes="(min-width: 1024px) 460px, 90vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/5" />

        <div className="glass absolute inset-x-4 bottom-4 rounded-[20px] p-5 sm:inset-x-5 sm:bottom-5 sm:p-6">
          <div className="flex items-center justify-between text-sm text-white/70">
            <span className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan" />
              </span>
              Showroom floor
            </span>
            <span className="tabular">Outside {OUTSIDE}°C</span>
          </div>

          <div className="relative mx-auto mt-2 w-full max-w-[280px]">
            <svg viewBox="0 0 280 150" className="w-full" aria-hidden>
              <path d={`M22 140 A${R} ${R} 0 0 1 258 140`} fill="none" stroke="rgb(255 255 255 / .14)" strokeWidth="10" strokeLinecap="round" />
              <path
                d={`M22 140 A${R} ${R} 0 0 1 258 140`}
                fill="none"
                stroke={`rgb(${mix.join(",")})`}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - Math.max(0.04, progress))}
              />
            </svg>
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center" aria-live="off">
              <span className="display tabular text-[64px] leading-none sm:text-[76px]">
                {Math.round(temp)}
                <span className="align-top text-[0.45em] text-white/60">°C</span>
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[13px]">
            <Chip icon={<Snowflake className="size-4" />} label="Cool" active />
            <Chip icon={<Wind className="size-4" />} label="Auto fan" />
            <Chip icon={<span className="text-[12px] font-bold tracking-tight">VRV</span>} label="Daikin" />
          </div>
        </div>
      </div>
      <p className="sr-only">Illustration: the room cools from {OUTSIDE} to {TARGET} degrees Celsius.</p>
    </div>
  );
}

function Chip({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <span className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 ${active ? "bg-white text-navy" : "bg-white/8 text-white/75"}`}>
      {icon}
      {label}
    </span>
  );
}

/** Slow, faint airflow strokes drifting across the hero. */
function AirflowLines() {
  return (
    <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full opacity-60" preserveAspectRatio="none" viewBox="0 0 1440 900">
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M-100 ${560 + i * 70} C 300 ${470 + i * 60}, 700 ${660 + i * 40}, 1540 ${500 + i * 70}`}
          fill="none"
          stroke="url(#airflow)"
          strokeWidth="1.2"
          strokeDasharray="2 14"
          className="animate-[airflow_14s_linear_infinite] motion-reduce:animate-none"
          style={{ animationDelay: `${i * -3}s` }}
        />
      ))}
      <defs>
        <linearGradient id="airflow" x1="0" x2="1">
          <stop offset="0" stopColor="#36d1e8" stopOpacity="0" />
          <stop offset=".5" stopColor="#36d1e8" stopOpacity=".7" />
          <stop offset="1" stopColor="#1e6bff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ScrollCue() {
  return (
    <div aria-hidden className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">
      <div className="flex h-10 w-6 justify-center rounded-full border border-white/25 pt-2">
        <span className="h-2 w-0.5 animate-bounce rounded-full bg-white/70 motion-reduce:animate-none" />
      </div>
    </div>
  );
}
