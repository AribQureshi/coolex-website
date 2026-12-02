import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "light" | "outline" | "outline-light" | "dark";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-lg font-medium " +
  "transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-soft " +
  "active:scale-[0.98] focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-60 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-cyan font-semibold text-ink shadow-[0_8px_24px_-10px_rgb(71_199_243/0.75)] hover:bg-cyan-300 hover:shadow-[0_14px_32px_-12px_rgb(71_199_243/0.9)]",
  light: "bg-white text-navy hover:bg-frost shadow-[0_8px_24px_-14px_rgb(6_18_41/0.5)]",
  dark: "bg-navy text-white hover:bg-ink",
  outline: "border border-line bg-white/60 text-navy hover:border-navy/40 hover:bg-white",
  "outline-light": "border border-white/25 text-white hover:border-white/60 hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-14 px-7 text-base",
};

/** Sheen that sweeps across on hover — the shared "premium" micro-interaction. */
function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 ease-out-soft group-hover:left-[120%] group-hover:opacity-100"
    />
  );
}

type Common = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

export function ButtonLink({
  variant = "primary", size = "md", className = "", children, ...rest
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      <Sheen />
      {children}
    </Link>
  );
}

export function ButtonAnchor({
  variant = "primary", size = "md", className = "", children, ...rest
}: Common & ComponentProps<"a">) {
  return (
    <a className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      <Sheen />
      {children}
    </a>
  );
}

export function Button({
  variant = "primary", size = "md", className = "", children, ...rest
}: Common & ComponentProps<"button">) {
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      <Sheen />
      {children}
    </button>
  );
}
