import { reasons } from "@/content/catalog";
import { images } from "@/content/images";
import { Icon } from "@/components/ui/Icon";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";

export function WhyUs() {
  return (
    <section className="bg-white py-24 md:py-32" aria-labelledby="why-title">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 id="why-title" className="heading text-balance text-[clamp(2rem,4vw,3.4rem)] text-navy">
                Why homeowners and facility teams choose us
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-slate">
                Cooling is a long-term relationship with your equipment. We earn it with workmanship you can
                inspect and service you can count on.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="relative mt-10 aspect-[5/4] overflow-hidden rounded-3xl">
              <SmartImage src={images.teamLifting.src} alt={images.teamLifting.alt} fill sizes="(min-width:1024px) 38vw, 100vw" className="object-cover" />
            </Reveal>
          </div>
        </div>

        <Stagger as="ul" className="divide-y divide-line border-y border-line lg:col-span-7">
          {reasons.map((r) => (
            <StaggerItem as="li" key={r.title} className="group grid grid-cols-[auto_1fr] gap-x-6 py-8 md:gap-x-10 md:py-10">
              <span className="grid size-14 place-items-center rounded-2xl border border-line text-electric transition-[background-color,color,border-color,transform] duration-500 ease-out-soft group-hover:-rotate-6 group-hover:border-electric group-hover:bg-electric group-hover:text-white">
                <Icon name={r.icon} className="size-6" />
              </span>
              <div>
                <h3 className="heading text-[1.6rem] text-navy">{r.title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-slate">{r.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
