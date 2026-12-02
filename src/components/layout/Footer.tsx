import Link from "next/link";
import { BadgeCheck, Mail, MapPin, Phone, Clock3 } from "lucide-react";
import { nav, site } from "@/config/site";
import { services } from "@/content/services";
import { mailLink, mapDirections, telLink } from "@/lib/contact";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon, type SocialKey } from "./SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();
  const { location: loc, contact } = site;

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="isobars pointer-events-none absolute inset-0" />
      <div className="wrap relative grid gap-12 pb-10 pt-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm leading-relaxed text-white/60">{site.description}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan/40 px-3.5 py-1.5 text-sm font-medium text-cyan">
            <BadgeCheck className="size-4" aria-hidden /> {site.dealer}
          </p>
          <ul className="mt-8 flex gap-2" aria-label="Social media">
            {(Object.keys(site.social) as SocialKey[]).filter((k) => site.social[k]).map((k) => (
              <li key={k}>
                <a
                  href={site.social[k]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={k}
                  className="grid size-10 place-items-center rounded-lg border border-white/12 text-white/70 transition-colors hover:border-white/40 hover:text-white"
                >
                  <SocialIcon name={k} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterCol title="Company" className="md:col-span-2">
          {nav.map((n) => (
            <li key={n.href}><FooterLink href={n.href}>{n.label}</FooterLink></li>
          ))}
          <li><FooterLink href="/quote">Request a quote</FooterLink></li>
        </FooterCol>

        <FooterCol title="Services" className="md:col-span-3">
          {services.map((s) => (
            <li key={s.slug}><FooterLink href={`/services/${s.slug}`}>{s.title}</FooterLink></li>
          ))}
        </FooterCol>

        <FooterCol title="Contact" className="md:col-span-3">
          <li>
            <a href={telLink} className="flex gap-3 text-white/70 transition-colors hover:text-white">
              <Phone className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
              <span>Office <span className="tabular">{contact.phone}</span></span>
            </a>
          </li>
          {contact.team.map((t) => (
            <li key={t.name}>
              <a href={`tel:${t.phoneHref}`} className="flex gap-3 text-white/70 transition-colors hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
                <span>{t.name} <span className="tabular">{t.phone}</span></span>
              </a>
            </li>
          ))}
          <li>
            <a href={mailLink()} className="flex gap-3 break-all text-white/70 transition-colors hover:text-white">
              <Mail className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
              {contact.email}
            </a>
          </li>
          <li>
            <a href={mapDirections()} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-white/70 transition-colors hover:text-white">
              <MapPin className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
              <address className="not-italic">
                {loc.street}, {loc.city} {loc.postalCode}
              </address>
            </a>
          </li>
          {contact.hours && (
            <li className="flex gap-3 text-white/70">
              <Clock3 className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
              {contact.hours}
            </li>
          )}
        </FooterCol>
      </div>

      <div className="wrap relative flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
        <p>© {year} {site.legalName}. All rights reserved.</p>
        <ul className="flex gap-6">
          <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
          <li><Link href="/terms" className="hover:text-white">Terms & conditions</Link></li>
        </ul>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-5 space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-white/60 transition-colors hover:text-white">
      {children}
    </Link>
  );
}
