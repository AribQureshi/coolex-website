# COOLEX website — Authorised Daikin Dealer, Mumbai

A premium, production-ready website for an air conditioning / HVAC company.
Built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide**.

> Company details come from the COOLEX company profile. Items still to confirm are marked "CONFIRM" in `src/config/site.ts`.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (Vercel, Netlify, any Node host)
npm start
npm run build:static # plain HTML/CSS/JS in ./out for any static host (cPanel, S3, Cloudflare Pages)
```

Requires Node 20.9+.

## Make it yours (in this order)

| What | Where |
| --- | --- |
| Company name, phone, WhatsApp, email, address, hours, social links, service areas, map location | `src/config/site.ts` |
| Production URL and form endpoint | `.env` (copy `.env.example`) |
| Services (titles, copy, inclusions, FAQs) — each gets its own SEO page | `src/content/services.ts` |
| Products, projects, statistics, testimonials, "why choose us", process | `src/content/catalog.ts` |
| Photos | `src/content/images.ts` — swap any `src` for your own photo (e.g. put files in `/public/projects/` and use `"/projects/site-01.jpg"`) |
| Company story, certifications, brand authorisations | `src/app/about/page.tsx` |
| Legal text | `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx` |
| Logo | `src/components/ui/Logo.tsx` and `src/app/icon.svg` |

### Placeholders are visible on purpose
Nothing company-specific has been invented. Anything not yet confirmed is shown with an amber dashed marker:

- Values in `[square brackets]` (address, city, project titles, FAQ answers) render as marked placeholders.
- **Statistics** render as `XX+` until you set `value` and `verified: true` in `catalog.ts`. Counters animate only for verified figures.
- **Testimonials** are labelled "Sample" until replaced with genuine, consented reviews (set `sample: false`).
- **Project and gallery photos** are representative Unsplash images and are labelled as such — replace them with your own installations.
- Certifications, awards and brand partnerships are empty slots on the About and Products pages.

Search the codebase for `[` and `PlaceholderTag` to find everything left to fill in.

## Enquiries & quotes

- **Contact form** (`/contact`, service pages) and **3-step quote wizard** (`/quote`) with validation, honeypot spam trap, loading, success and error states.
- If `NEXT_PUBLIC_FORM_ENDPOINT` is set, submissions are POSTed as JSON (works with Formspree, Web3Forms, Getform, a CRM webhook or your own API).
- If it's empty, the enquiry opens in **WhatsApp with every field pre-filled**, so no lead is lost while you set up a backend.
- Product "Enquire" buttons deep-link to the wizard (`/quote?product=cassette`), pre-selecting the product.
- Floating WhatsApp button (desktop), Call / WhatsApp / Quote bar (mobile), click-to-call, click-to-email, Google Maps embed and directions link.

## SEO

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards; generated OG image (`/opengraph-image`).
- `sitemap.xml`, `robots.txt`, web manifest.
- JSON-LD: `HVACBusiness` (LocalBusiness) with the full service catalogue, `Service` + `FAQPage` on each service page, `BreadcrumbList` on inner pages.
- Location-based titles switch on automatically once `site.location.city` is set (e.g. "AC Repair & Maintenance in Pune").
- One `h1` per page, logical heading order, semantic landmarks.

## Performance & accessibility

- Self-hosted variable font (no external font request), `next/image` with AVIF/WebP and lazy loading, hero images prioritised.
- Above-the-fold entrance animations are CSS (paint before JavaScript loads); scroll reveals use Motion.
- `prefers-reduced-motion` respected globally (Motion `reducedMotion="user"` + CSS).
- Skip link, visible focus rings, labelled controls, keyboard-operable tabs, carousel, accordion and gallery lightbox (← → Esc).

## Structure

```
src/
  app/                 routes (home, about, services, services/[slug], products, projects,
                       gallery, contact, quote, privacy-policy, terms, sitemap, robots, OG image)
  components/
    layout/            Header, Footer, PageHero, QuickContact (WhatsApp/Call), LegalPage
    sections/          Hero, Intro, ServicesGrid, WhyUs, Process, ProductShowcase,
                       ProjectsGallery, GalleryGrid, Stats, Testimonials, CTA
    forms/             EnquiryForm, QuoteWizard, Field
    products/          ProductArt (SVG product renders)
    ui/                Button, Reveal, Counter, SmartImage, Faq, Icon, Logo, Placeholder
  config/site.ts       company details
  content/             services, catalogue, images
  lib/                 contact links, enquiry submit/validation, SEO helpers
```

Font: Archivo (SIL Open Font License, see `src/fonts/OFL.txt`).

## Security

- No database, login or admin panel: nothing on the server to break into or leak.
- Security headers (CSP, clickjacking protection, HSTS, nosniff, referrer and permissions policies) in `src/config/security.ts`.
  Node/Vercel builds send them automatically; static hosts (Netlify, Cloudflare Pages) read `public/_headers`.
  On cPanel/Apache, add the same headers in `.htaccess`.
- Forms: input length limits, control-character stripping, honeypot field and a minimum fill time to stop spam bots.
  All user text is escaped by React; links opened from forms use `noopener`.
- Run `npm audit` every few months and keep Next.js updated.
- Keep the domain registrar, hosting, Gmail and Web3Forms accounts on strong passwords with two-factor authentication.
