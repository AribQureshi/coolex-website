import { Clock3, Mail, MapPin, MessageCircle, Phone, UserRound } from "lucide-react";
import { site } from "@/config/site";
import { images } from "@/content/images";
import { PageHero } from "@/components/layout/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { mailLink, mapDirections, mapEmbed, telLink, whatsappLink } from "@/lib/contact";
import { pageMeta, inCity } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description: `Call, WhatsApp or email ${site.name}, authorised Daikin dealer in Jogeshwari West${inCity}, for installation, AMC and repair enquiries.`,
  path: "/contact",
});

export default function ContactPage() {
  const { contact, location: loc } = site;
  const channels = [
    { icon: Phone, title: "Office", value: contact.phone, href: telLink, note: contact.hours },
    { icon: MessageCircle, title: "WhatsApp", value: "Chat with our team", href: whatsappLink(), note: "Send photos of your unit or site", external: true },
    { icon: Mail, title: "Email", value: contact.email, href: mailLink(), note: `Also: ${contact.emailAlt}` },
  ];

  return (
    <>
      <PageHero
        title="Talk to COOLEX"
        lede="Installations, maintenance contracts, repairs or a new project. Reach us the way that suits you."
        crumbs={[{ name: "Contact", path: "/contact" }]}
        image={images.projCaratlane}
      />

      <section className="bg-white pt-16 md:pt-20">
        <div className="wrap">
          <Stagger className="grid gap-4 md:grid-cols-3">
            {channels.map((c) => (
              <StaggerItem key={c.title}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full items-start gap-5 rounded-2xl border border-line p-7 transition-[border-color,box-shadow] duration-500 hover:border-electric/40 hover:shadow-[0_24px_48px_-30px_rgb(10_27_56/0.35)]"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mist text-electric transition-colors duration-500 group-hover:bg-navy group-hover:text-cyan">
                    <c.icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-slate">{c.title}</span>
                    <span className="mt-1 block break-words text-lg font-semibold text-navy tabular">{c.value}</span>
                    <span className="mt-1 block break-words text-sm text-steel">{c.note}</span>
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <Reveal className="rounded-3xl border border-line p-7 md:p-10 lg:col-span-7">
            <h2 className="heading text-3xl text-navy">Send an enquiry</h2>
            <p className="mt-2 text-slate">Tell us what you need and where. We&apos;ll get back to you with next steps.</p>
            <div className="mt-8"><EnquiryForm source="contact" /></div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4 lg:col-span-5">
            <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-3xl border border-line bg-mist">
              <iframe
                title="COOLEX office location on Google Maps"
                src={mapEmbed()}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="rounded-3xl bg-navy p-7 text-white">
              <div className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-cyan" aria-hidden />
                <div>
                  <p className="font-semibold">Office</p>
                  <address className="mt-1 not-italic text-white/70">
                    {loc.street}<br />
                    {loc.city} {loc.postalCode}, {loc.region}
                  </address>
                  <a href={mapDirections()} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-medium text-cyan hover:text-white">
                    Get directions
                  </a>
                </div>
              </div>
              <div className="mt-6 flex gap-4 border-t border-white/10 pt-6">
                <Clock3 className="mt-1 size-5 shrink-0 text-cyan" aria-hidden />
                <div>
                  <p className="font-semibold">Working hours</p>
                  <p className="mt-1 text-white/70">{contact.hours}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-4 border-t border-white/10 pt-6">
                <UserRound className="mt-1 size-5 shrink-0 text-cyan" aria-hidden />
                <div className="grid gap-3">
                  <p className="font-semibold">Speak to our team</p>
                  {contact.team.map((t) => (
                    <a key={t.name} href={`tel:${t.phoneHref}`} className="text-white/75 hover:text-white">
                      {t.name} <span className="tabular">{t.phone}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
