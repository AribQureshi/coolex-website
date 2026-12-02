import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  title, lede, action, tone = "dark", align = "split", as: H = "h2",
}: {
  title: ReactNode;
  lede?: ReactNode;
  action?: ReactNode;
  tone?: "dark" | "light";
  align?: "split" | "stack";
  as?: "h1" | "h2";
}) {
  const t = tone === "light" ? "text-white" : "text-navy";
  const l = tone === "light" ? "text-white/65" : "text-slate";
  return (
    <Reveal
      className={
        align === "split"
          ? "grid gap-6 md:grid-cols-12 md:items-end"
          : "flex max-w-3xl flex-col gap-5"
      }
    >
      <H className={`heading text-balance text-[clamp(2rem,4.2vw,3.5rem)] ${t} ${align === "split" ? "md:col-span-7" : ""}`}>
        {title}
      </H>
      {(lede || action) && (
        <div className={`flex flex-col items-start gap-6 ${align === "split" ? "md:col-span-5 md:pb-1.5" : ""}`}>
          {lede && <p className={`max-w-xl text-pretty text-lg leading-relaxed ${l}`}>{lede}</p>}
          {action}
        </div>
      )}
    </Reveal>
  );
}
