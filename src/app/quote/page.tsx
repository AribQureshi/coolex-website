import { Suspense } from "react";
import { ClipboardCheck, Ruler, FileText } from "lucide-react";
import { images } from "@/content/images";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteWizard } from "@/components/forms/QuoteWizard";
import { pageMeta, inCity } from "@/lib/seo";

export const metadata = pageMeta({
  title: `Get a Free Quote${inCity}`,
  description: "Request a free, itemised quotation for AC installation, AMC, repair or a complete HVAC system.",
  path: "/quote",
});

const after = [
  { icon: ClipboardCheck, title: "We review your request", body: "An engineer checks the details and may call with a few questions." },
  { icon: Ruler, title: "Site survey", body: "For installations, we visit to measure the space and assess heat load." },
  { icon: FileText, title: "Itemised quote", body: "You receive a written quote with equipment, labour and materials listed." },
];

export default function QuotePage() {
  return (
    <>
      <PageHero
        title="Get a free quote"
        lede="Three short steps. No obligation — just a clear recommendation and an itemised price."
        crumbs={[{ name: "Get a quote", path: "/quote" }]}
        image={images.planning}
      />
      <section id="quote" className="bg-frost py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-40px_rgb(11_31_63/0.4)] md:p-10 lg:col-span-8">
            <Suspense fallback={<div className="skeleton h-96 rounded-2xl" />}>
              <QuoteWizard />
            </Suspense>
          </div>
          <aside className="lg:col-span-4">
            <h2 className="heading text-2xl text-navy">What happens next</h2>
            <ol className="mt-8 space-y-8">
              {after.map((a, i) => (
                <li key={a.title} className="flex gap-5">
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-white text-electric ring-1 ring-line">
                    <a.icon className="size-5" aria-hidden />
                    <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-navy text-[11px] font-semibold text-white tabular">{i + 1}</span>
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy">{a.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-slate">{a.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
