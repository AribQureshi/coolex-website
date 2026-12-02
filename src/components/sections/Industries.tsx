import { industries } from "@/content/catalog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export function Industries() {
  return (
    <section className="bg-white py-24 md:py-32" aria-labelledby="industries-title">
      <div className="wrap">
        <SectionHeading
          title={<span id="industries-title">Industries we serve</span>}
          lede="From premium homes to banks, retail brands, labs and factories, every sector with its own comfort and performance needs."
        />
        <Stagger as="ul" className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((it) => (
            <StaggerItem as="li" key={it.title} className="bg-white p-7 md:p-8">
              <h3 className="heading text-xl text-navy">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">{it.body}</p>
              {it.proof && <p className="mt-4 text-sm font-medium text-electric">{it.proof}</p>}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
