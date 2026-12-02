import { stats } from "@/content/catalog";
import { yearsInBusiness } from "@/config/site";
import { Counter } from "@/components/ui/Counter";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

/** Figures from the COOLEX company profile. Edit them in src/content/catalog.ts. */
export function Stats() {
  const list = stats(yearsInBusiness());
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-24" aria-label="COOLEX in numbers">
      <div aria-hidden className="absolute -right-40 -top-40 size-[520px] rounded-full bg-cyan/20 blur-[120px] animate-drift" />
      <div className="wrap relative">
        <Stagger as="ul" className={`grid grid-cols-2 gap-y-12 ${list.length > 2 ? "lg:grid-cols-4" : "mx-auto max-w-4xl"}`}>
          {list.map((s, i) => (
            <StaggerItem
              as="li"
              key={s.label}
              className={`flex flex-col gap-3 px-4 sm:px-8 ${i % 2 === 1 ? "border-l border-white/10" : ""} lg:border-l lg:border-white/10 lg:first:border-l-0`}
            >
              <span className="display text-[clamp(2.4rem,5.4vw,4.6rem)] text-white">
                <Counter to={s.value} suffix={s.suffix} />
              </span>
              <span className="max-w-[16rem] text-white/60">{s.label}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
