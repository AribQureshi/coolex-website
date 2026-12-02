import { Check } from "lucide-react";
import { products } from "@/content/catalog";
import { images } from "@/content/images";
import { PageHero } from "@/components/layout/PageHero";
import { ProductArt } from "@/components/products/ProductArt";
import { CTA } from "@/components/sections/CTA";
import { TonnageCalculator } from "@/components/sections/TonnageCalculator";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta, inCity } from "@/lib/seo";

export const metadata = pageMeta({
  title: `Daikin & Multi-Brand ACs: VRV, Cassette, Ductable, AHU, Split${inCity}`,
  description: "VRV systems, cassettes, ductable units, AHUs, split, window and tower ACs from Daikin and other leading brands, supplied and installed by COOLEX in Mumbai.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Air conditioning for every space"
        lede="Authorised Daikin dealer, also supplying other leading brands. Compare the system types here, then let us size the right one for your space."
        crumbs={[{ name: "Products", path: "/products" }]}
        image={images.splitDisplay}
      />

      {/* Quick comparison */}
      <section className="bg-white py-20 md:py-24" aria-labelledby="compare-title">
        <div className="wrap">
          <h2 id="compare-title" className="heading text-3xl text-navy">At a glance</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[720px] text-left text-[15px]">
              <thead className="bg-frost text-slate">
                <tr>
                  <th scope="col" className="px-6 py-4 font-medium">Type</th>
                  <th scope="col" className="px-6 py-4 font-medium">System type</th>
                  <th scope="col" className="px-6 py-4 font-medium">Best for</th>
                  <th scope="col" className="px-6 py-4 font-medium">Key strength</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {products.map((p) => (
                  <tr key={p.kind} className="transition-colors hover:bg-frost/60">
                    <th scope="row" className="px-6 py-4 font-semibold text-navy"><a href={`#${p.kind}`} className="hover:text-electric">{p.name}</a></th>
                    <td className="px-6 py-4 text-navy">{p.type}</td>
                    <td className="px-6 py-4 text-slate">{p.bestFor}</td>
                    <td className="px-6 py-4 text-slate">{p.highlights[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-steel">Capacity is selected for each project after a site survey.</p>
        </div>
      </section>

      <section className="bg-frost py-10 md:py-16">
        <div className="wrap space-y-6">
          {products.map((p, i) => (
            <Reveal key={p.kind} as="article">
              <div id={p.kind} className="grid scroll-mt-28 overflow-hidden rounded-3xl bg-white md:grid-cols-2">
                <div className={`flex items-center justify-center bg-[radial-gradient(120%_90%_at_50%_30%,#ffffff_0%,#eef2f7_60%,#dfe6ef_100%)] p-10 md:p-14 ${i % 2 ? "md:order-2" : ""}`}>
                  <ProductArt kind={p.kind} className="w-full max-w-[420px]" />
                </div>
                <div className="flex flex-col p-8 md:p-14">
                  <h2 className="heading text-[clamp(1.8rem,3vw,2.6rem)] text-navy">{p.name}</h2>
                  <p className="mt-4 max-w-lg text-lg leading-relaxed text-slate">{p.summary}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-line py-6">
                    <div><dt className="text-sm text-slate">System type</dt><dd className="mt-1 font-semibold text-navy">{p.type}</dd></div>
                    <div><dt className="text-sm text-slate">Best for</dt><dd className="mt-1 font-semibold text-navy">{p.bestFor}</dd></div>
                  </dl>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-1.5 rounded-full bg-mist px-3.5 py-1.5 text-sm text-navy">
                        <Check className="size-3.5 text-electric" aria-hidden /> {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-10">
                    <ButtonLink href={`/quote?product=${p.kind}`}>Enquire now</ButtonLink>
                    <ButtonLink href="/contact" variant="outline">Ask an engineer</ButtonLink>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>


      <TonnageCalculator />

      <div className="py-20 md:py-28"><CTA title="Not sure which system fits your space?" body="An engineer will visit, measure the heat load and recommend the right type and capacity — with a written quote." /></div>
    </>
  );
}
