import { images } from "@/content/images";
import { site } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ButtonLink } from "@/components/ui/Button";

const pillars = [
  {
    title: "Experience since 2009",
    body: "Over 2,500 air conditioning units installed across residential, commercial and industrial sectors.",
  },
  {
    title: "Daikin and multi-brand",
    body: "Authorised Daikin dealer, also supplying other leading brands, with advanced, energy-efficient systems.",
  },
  {
    title: "Customer satisfaction",
    body: "Quality products and reliable service, with a focus on long-term trust and environmental responsibility.",
  },
];

export function Intro() {
  return (
    <section className="relative bg-white py-24 md:py-32" aria-labelledby="intro-title">
      <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pr-8">
          <Reveal>
            <h2 id="intro-title" className="heading text-balance text-[clamp(2rem,4vw,3.4rem)] text-navy">
              Comfort, quality and value. Every time.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate">
              {site.name} is an authorised dealer of Daikin air conditioning, dedicated to advanced, energy-efficient
              cooling and heating. We serve residential, commercial and industrial customers with professional
              installation, regular maintenance and annual service contracts, from our base in Mumbai to projects
              across India.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <ButtonLink href="/about" variant="outline" className="mt-10">About COOLEX</ButtonLink>
          </Reveal>

          <dl className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-1">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.06 * i} className="bg-white p-6">
                <dt className="font-semibold text-navy">{p.title}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-slate">{p.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <Reveal className="relative ml-auto aspect-[4/5] w-[86%] overflow-hidden rounded-3xl">
            <SmartImage src={images.projCorridor.src} alt={images.projCorridor.alt} fill sizes="(min-width:1024px) 45vw, 86vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.15} className="absolute -bottom-10 left-0 aspect-square w-[48%] overflow-hidden rounded-3xl border-[6px] border-white shadow-[0_30px_60px_-30px_rgb(10_27_56/0.45)]">
            <SmartImage src={images.projCassette.src} alt={images.projCassette.alt} fill sizes="(min-width:1024px) 25vw, 48vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.25} className="absolute right-4 top-6 max-w-[220px] rounded-2xl bg-navy p-5 text-white shadow-xl md:right-[-12px]">
            <p className="text-sm text-cyan">{site.dealer}</p>
            <p className="heading mt-1 text-xl">Trusted for cooling since 2009</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
