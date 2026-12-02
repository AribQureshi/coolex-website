import { Phone } from "lucide-react";
import { images } from "@/content/images";
import { site } from "@/config/site";
import { telLink } from "@/lib/contact";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";

export function CTA({
  title = "Ready to experience the perfect cooling solution?",
  body = "Tell us about your space. We'll survey it, recommend the right system and send an itemised quote — with no obligation.",
}: { title?: string; body?: string }) {
  return (
    <section className="bg-white py-6 md:py-10" aria-labelledby="cta-title">
      <div className="wrap">
        <Reveal className="grain relative isolate overflow-hidden rounded-[32px] bg-navy px-6 py-20 text-white md:px-16 md:py-28">
          <div aria-hidden className="absolute inset-0 -z-20">
            <SmartImage src={images.towerBlue.src} alt="" fill sizes="100vw" className="object-cover opacity-25" />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,var(--color-navy)_30%,rgb(71_199_243/0.45))]" />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 id="cta-title" className="display text-balance text-[clamp(2.3rem,5.4vw,4.6rem)]">{title}</h2>
              <p className="mt-6 max-w-xl text-lg text-white/70">{body}</p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <ButtonLink href="/quote" size="lg" variant="light" className="w-full lg:w-auto">Request a quote</ButtonLink>
              <ButtonLink href="/contact" size="lg" variant="outline-light" className="w-full lg:w-auto">Contact our team</ButtonLink>
              <a href={telLink} className="mt-2 flex items-center gap-2 text-white/70 transition-colors hover:text-white">
                <Phone className="size-4" aria-hidden /> or call <span className="tabular">{site.contact.phone}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
