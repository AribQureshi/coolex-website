import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { JsonLd, breadcrumbSchema } from "@/lib/seo";

export function PageHero({
  title, lede, crumbs, image, children,
}: {
  title: string;
  lede?: string;
  crumbs: { name: string; path: string }[];
  image?: { src: string; alt: string };
  children?: ReactNode;
}) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="grain relative isolate overflow-hidden bg-ink pb-20 pt-36 text-white md:pb-28 md:pt-44">
      {image && (
        <div aria-hidden className="absolute inset-0 -z-20">
          <SmartImage src={image.src} alt="" fill priority fade={false} sizes="100vw" className="object-cover opacity-30" />
        </div>
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,var(--color-ink)_25%,rgb(6_18_41/0.75)_65%,rgb(11_31_63/0.5))]" />
      <div aria-hidden className="isobars absolute inset-0 -z-10" />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="animate-rise">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/55">
            {trail.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                {i === trail.length - 1 ? (
                  <span aria-current="page" className="text-white/85">{c.name}</span>
                ) : (
                  <Link href={c.path} className="transition-colors hover:text-white">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 style={{ animationDelay: "80ms" }} className="animate-rise display mt-8 max-w-4xl text-balance text-[clamp(2.6rem,6vw,5rem)]">
          {title}
        </h1>
        {lede && (
          <p style={{ animationDelay: "200ms" }} className="animate-rise mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/70 md:text-xl">
            {lede}
          </p>
        )}
        {children && <div style={{ animationDelay: "320ms" }} className="animate-rise mt-10">{children}</div>}
      </div>
      <JsonLd data={breadcrumbSchema(trail)} />
    </section>
  );
}
