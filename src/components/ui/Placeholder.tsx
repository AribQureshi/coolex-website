import { isPlaceholder } from "@/config/site";

/** Small marker so editors can spot content that still needs real data. */
export function PlaceholderTag({ label = "Placeholder", tone = "light" }: { label?: string; tone?: "light" | "dark" }) {
  return (
    <span
      title="Replace with verified company information"
      className={`inline-flex items-center gap-1 rounded-full border border-dashed px-2 py-0.5 text-[11px] font-medium leading-none tracking-normal ${
        tone === "dark" ? "border-white/30 text-white/60" : "border-amber-500/60 text-amber-700 bg-amber-50"
      }`}
    >
      {label}
    </span>
  );
}

/** Renders text; if it's a [placeholder], styles it so it reads as such. */
export function P({ children, tone = "light" }: { children: string; tone?: "light" | "dark" }) {
  if (!isPlaceholder(children)) return <>{children}</>;
  return (
    <span
      title="Placeholder — replace in src/config or src/content"
      className={`underline decoration-dashed underline-offset-4 ${
        tone === "dark" ? "decoration-amber-300/70" : "rounded bg-amber-50 px-1 text-amber-900 decoration-amber-500/70"
      }`}
    >
      {children.slice(1, -1)}
    </span>
  );
}
