import { process } from "@/content/catalog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

/** A genuine sequence — so numbered steps are earned here. */
export function Process() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white md:py-32" aria-labelledby="process-title">
      <div aria-hidden className="isobars absolute inset-0" />
      <div className="wrap relative">
        <SectionHeading
          tone="light"
          title={<span id="process-title">How an installation comes together</span>}
          lede="Five stages, one accountable team. You always know what happens next and who is responsible for it."
        />
        <Stagger as="ul" className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((p, i) => (
            <StaggerItem as="li" key={p.title} className="relative flex flex-col bg-navy p-7 transition-colors duration-500 hover:bg-navy-2">
              <span className="display tabular text-5xl text-white/15">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="heading mt-10 text-xl">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/65">{p.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
