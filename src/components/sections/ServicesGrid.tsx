import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { services } from "@/content/services";
import { images } from "@/content/images";
import { Icon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function ServicesGrid({ showHeading = true }: { showHeading?: boolean }) {
  const [a, b, ...rest] = services;
  return (
    <section className="bg-frost py-24 md:py-32" aria-labelledby={showHeading ? "services-title" : undefined}>
      <div className="wrap">
        {showHeading && (
          <SectionHeading
            title={<span id="services-title">Air conditioning, installed and cared for by one team</span>}
            lede="Installation, AMC, repairs, gas refilling, ducting, chilled water and custom design-and-build, for homes, businesses and industry across India."
            action={<ButtonLink href="/services" variant="outline">All services</ButtonLink>}
          />
        )}

        <Stagger className={`${showHeading ? "mt-16" : ""} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {[a, b].map((s) => (
            <StaggerItem key={s.slug} className="sm:col-span-1 lg:col-span-2">
              <FeatureCard service={s} />
            </StaggerItem>
          ))}
          <StaggerItem className="sm:col-span-2 lg:col-span-4">
            <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-12">
              {rest.map((s) => (
                <ServiceRow key={s.slug} service={s} />
              ))}
            </ul>
          </StaggerItem>
          <StaggerItem className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/contact"
              className="group flex h-full flex-col gap-6 rounded-2xl bg-navy p-7 text-white transition-colors duration-500 hover:bg-navy-2 md:flex-row md:items-center md:justify-between md:p-9"
            >
              <div className="flex items-start gap-5">
                <MessageCircle className="mt-1 size-7 shrink-0 text-cyan" strokeWidth={1.6} aria-hidden />
                <div>
                  <h3 className="heading text-2xl">Not sure what you need?</h3>
                  <p className="mt-2 max-w-xl text-white/70">Describe the space or the problem and our team will recommend the right solution.</p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-cyan">
                Talk to our team <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}

type S = (typeof services)[number];

function FeatureCard({ service: s }: { service: S }) {
  const img = images[s.image];
  return (
    <Link
      href={`/services/${s.slug}`}
      className="group relative flex h-[420px] flex-col justify-end overflow-hidden rounded-2xl bg-navy p-7 text-white md:h-[460px] md:p-9"
    >
      <SmartImage src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.06]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/5" />
      <div className="relative">
        <span className="glass mb-5 inline-grid size-12 place-items-center rounded-xl">
          <Icon name={s.icon} className="size-6 text-cyan" />
        </span>
        <h3 className="heading text-[clamp(1.6rem,2.6vw,2.2rem)]">{s.title}</h3>
        <p className="mt-3 max-w-md text-white/75">{s.short}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-white">
          Learn more
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

function ServiceRow({ service: s }: { service: S }) {
  return (
    <li className="border-b border-line">
      <Link href={`/services/${s.slug}`} className="group grid grid-cols-[1fr_auto] items-start gap-6 py-6 md:py-7">
        <div>
          <h3 className="heading text-xl text-navy transition-colors duration-300 group-hover:text-electric">{s.title}</h3>
          <p className="mt-2 max-w-md text-[15px] leading-relaxed text-slate">{s.short}</p>
        </div>
        <ArrowUpRight className="mt-1 size-5 text-steel transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric" aria-hidden />
      </Link>
    </li>
  );
}
