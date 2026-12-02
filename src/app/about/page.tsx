import { BadgeCheck, Leaf, Target } from "lucide-react";
import { site } from "@/config/site";
import { images } from "@/content/images";
import { mission, vision } from "@/content/catalog";
import { PageHero } from "@/components/layout/PageHero";
import { WhyUs } from "@/components/sections/WhyUs";
import { Stats } from "@/components/sections/Stats";
import { Milestones } from "@/components/sections/Milestones";
import { Industries } from "@/components/sections/Industries";
import { CTA } from "@/components/sections/CTA";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description: `${site.name} is an authorised Daikin air conditioning dealer in Mumbai, founded in 2009, with over 2,500 units installed for homes, businesses and industry.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="The air conditioning solution, since 2009"
        lede={`${site.name} is an authorised Daikin dealer delivering advanced, energy-efficient cooling and heating for homes, businesses and industry.`}
        crumbs={[{ name: "About", path: "/about" }]}
        image={images.projOpenPlan}
      />

      <section className="bg-white py-24 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <SmartImage src={images.projSpiral.src} alt={images.projSpiral.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="heading text-[clamp(2rem,3.6vw,3rem)] text-navy">About the company</h2>
            </Reveal>
            <Reveal delay={0.06} className="mt-8 space-y-6 text-lg leading-relaxed text-slate">
              <p>
                Founded in 2009, {site.name} is a certified, authorised Daikin air conditioning dealer delivering quality cooling
                solutions and excellence in every project. We cater to residential, commercial and industrial needs with
                professional installation, regular maintenance, annual service contracts, repairs and upgrades.
              </p>
              <p>
                With over 2,500 air conditioning units installed, our work ranges from premium residences to a
                25,000 sq ft banking project and a 360 HP design-and-build installation for BNM Jewellers. We are based
                in Jogeshwari West, Mumbai, and provide services across India.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              <Reveal className="bg-white p-7">
                <Target className="size-6 text-electric" strokeWidth={1.6} aria-hidden />
                <h3 className="heading mt-5 text-xl text-navy">Mission</h3>
                <p className="mt-3 leading-relaxed text-slate">{mission}</p>
              </Reveal>
              <Reveal delay={0.06} className="bg-white p-7">
                <Leaf className="size-6 text-electric" strokeWidth={1.6} aria-hidden />
                <h3 className="heading mt-5 text-xl text-navy">Vision</h3>
                <p className="mt-3 leading-relaxed text-slate">{vision}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Stats />

      <section className="bg-white py-24 md:py-28" aria-labelledby="ms-title">
        <div className="wrap">
          <Reveal>
            <h2 id="ms-title" className="heading text-[clamp(2rem,3.6vw,3rem)] text-navy">Our milestones</h2>
          </Reveal>
          <div className="mt-14"><Milestones /></div>
        </div>
      </section>

      <section className="bg-frost py-20" aria-labelledby="cred-title">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-navy text-cyan">
              <BadgeCheck className="size-7" strokeWidth={1.6} aria-hidden />
            </span>
            <div>
              <h2 id="cred-title" className="heading text-2xl text-navy">Certified {site.dealer}</h2>
              <p className="mt-2 max-w-xl text-slate">
                COOLEX holds an official Daikin dealership certificate. You get genuine Daikin products, manufacturer
                warranty support and installation by an authorised team.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Industries />
      <WhyUs />
      <div className="pb-20 md:pb-28"><CTA /></div>
    </>
  );
}
