import { Snowflake } from "lucide-react";

const items = [
  "Authorised Daikin Dealer",
  "Since 2009",
  "2,500+ units installed",
  "VRV / VRF systems",
  "Chilled water AHUs",
  "Cassette & ductable units",
  "Annual maintenance contracts",
  "Gas refilling & repairs",
  "PAN India service",
];

/** Slow, continuous strip of facts beneath the hero. Pauses on hover; static for reduced motion. */
export function TrustStrip() {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap">
          <span className="wide text-lg font-semibold tracking-[-0.01em] text-white md:text-xl">{t}</span>
          <Snowflake className="size-4 text-cyan" aria-hidden />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Highlights" className="group relative overflow-hidden border-y border-white/10 bg-navy py-5">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-full motion-reduce:flex-wrap">
        {row()}
        {row(true)}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-navy to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-navy to-transparent" />
    </section>
  );
}
