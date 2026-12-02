import type { Metadata } from "next";
import { site, isPlaceholder } from "@/config/site";
import { services } from "@/content/services";

const city = isPlaceholder(site.location.city) ? "" : site.location.city;
export const inCity = city ? ` in ${city}` : "";

export function pageMeta({
  title, description, path,
}: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}

/** LocalBusiness / HVACBusiness structured data with the service catalogue. */
export function localBusinessSchema() {
  const { location: l, contact } = site;
  const clean = (v: string) => (isPlaceholder(v) ? undefined : v);

  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: contact.phoneHref,
    email: contact.email,
    image: `${site.url}/opengraph-image`,
    brand: { "@type": "Brand", name: "Daikin" },
    foundingDate: site.foundedYear ? String(site.foundedYear) : undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: clean(l.street),
      addressLocality: clean(l.city),
      addressRegion: clean(l.region),
      postalCode: clean(l.postalCode),
      addressCountry: l.country,
    },
    ...(l.geo.lat && l.geo.lng
      ? { geo: { "@type": "GeoCoordinates", latitude: l.geo.lat, longitude: l.geo.lng } }
      : {}),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    hasMap: site.location.mapLink,
    areaServed: [{ "@type": "City", name: "Mumbai" }, { "@type": "Country", name: "India" }],
    sameAs: Object.values(site.social).filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Air conditioning services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.short, url: `${site.url}/services/${s.slug}` },
      })),
    },
  };
}

export function serviceSchema(slug: string) {
  const s = services.find((x) => x.slug === slug);
  if (!s) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.intro,
    serviceType: s.title,
    provider: { "@id": `${site.url}/#business` },
    areaServed: city || undefined,
    url: `${site.url}/services/${s.slug}`,
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  const real = faqs.filter((f) => !f.a.startsWith("["));
  if (!real.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: real.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
