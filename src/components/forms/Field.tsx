import { AlertCircle } from "lucide-react";
import type { ReactNode } from "react";

export const inputClass = (invalid?: boolean) =>
  `w-full rounded-lg border bg-white px-4 text-[16px] text-ink placeholder:text-steel transition-[border-color,box-shadow] duration-200 outline-none ` +
  `focus:border-electric focus:shadow-[0_0_0_4px_rgb(22_119_184/0.12)] ` +
  (invalid ? "border-red-500/80 shadow-[0_0_0_4px_rgb(239_68_68/0.08)]" : "border-line hover:border-steel/60");

export function Field({
  id, label, error, optional, children, hint,
}: { id: string; label: string; error?: string; optional?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium text-navy">
        {label}
        {optional && <span className="text-xs font-normal text-steel">Optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1.5 text-sm text-red-600">
          <AlertCircle className="size-4 shrink-0" aria-hidden /> {error}
        </p>
      ) : hint ? (
        <p className="text-sm text-steel">{hint}</p>
      ) : null}
    </div>
  );
}
