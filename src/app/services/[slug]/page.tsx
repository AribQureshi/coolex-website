import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MessageCircle, Phone } from "lucide-react";
import { services, getService } from "@/content/services";
import { images } from "@/content/images";
import { site } from "@/config/site";
import { PageHero } from "@/components/layout/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Faq } from "@/components/ui/Faq";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { CTA } from "@/components/sections/CTA";
import { JsonLd, faqSchema, inCity, pageMeta, serviceSchema } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/contact";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: `${s.title}${inCity}`, description: s.short, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const img = images[s.image];
  const related = services.filter((x) => x.slug !== s.slug && x.segment === s.segment).slice(0, 3);
  const others = related.length >= 3 ? related : [...related, ...services.filter((x) => x.slug !== s.slug && !related.includes(x))].slice(0, 3);

  return (
    <>
      <PageHero
        title={s.title}
        lede={s.short}
        crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]}
        image={img}
      />

      <section className="bg-white py-20 md:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="heading text-pretty text-[clamp(1.4rem,2.3vw,1.9rem)] leading-snug text-navy">{s.intro}</p>
            </Reveal>

            <Reveal className="relative mt-14 aspect-[16/10] overflow-hidden rounded-3xl">
              <SmartImage src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            </Reveal>

            <div className="mt-16 grid gap-12 md:grid-cols-2">
              <Reveal>
                <h2 className="heading text-2xl text-navy">What&apos;s included</h2>
                <ul className="mt-6 space-y-4">
                  {s.includes.map((x) => (
                    <li key={x} className="flex gap-3 leading-relaxed text-slate">
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-electric/10 text-electric">
                        <Check className="size-3.5" aria-hidden />
                      </span>
                      <span className={x.includes("[") ? "text-amber-800" : ""}>{x}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="heading text-2xl text-navy">Ideal for</h2>
                <ul className="mt-6 space-y-3">
                  {s.idealFor.map((x) => (
                    <li key={x} className="rounded-xl border border-line px-5 py-4 font-medium text-navy">{x}</li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="mt-20">
              <h2 className="heading text-3xl text-navy">Common questions</h2>
              <div className="mt-8"><Faq items={s.faqs} /></div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-3xl border border-line bg-frost p-7 md:p-9 lg:sticky lg:top-28">
              <h2 className="heading text-2xl text-navy">Request this service</h2>
              <p className="mt-2 text-slate">Share a few details and we&apos;ll call you back to schedule a visit.</p>
              <div className="mt-8"><EnquiryForm defaultService={s.title} source="service" compact /></div>
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-line pt-6">
                <a href={telLink} className="flex items-center justify-center gap-2 rounded-lg border border-line bg-white py-3 text-sm font-medium text-navy hover:border-navy/30">
                  <Phone className="size-4" aria-hidden /> Call us
                </a>
                <a href={whatsappLink(`Hello ${site.name}, I'm interested in ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-lg border border-line bg-white py-3 text-sm font-medium text-navy hover:border-navy/30">
                  <MessageCircle className="size-4" aria-hidden /> WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-frost py-20 md:py-24" aria-labelledby="related-title">
        <div className="wrap">
          <h2 id="related-title" className="heading text-3xl text-navy">Related services</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {others.map((r) => (
              <li key={r.slug}>
                <Link href={`/services/${r.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-electric/40">
                  <Icon name={r.icon} className="size-7 text-electric" />
                  <h3 className="heading mt-6 text-xl text-navy">{r.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] text-slate">{r.short}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium text-electric">
                    Learn more <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="py-20 md:py-28"><CTA /></div>

      <JsonLd data={serviceSchema(s.slug)} />
      <JsonLd data={faqSchema(s.faqs)} />
    </>
  );
}
