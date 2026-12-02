/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — edit this file first.
 *  Every company-specific detail on the website comes from here.
 *  Source: COOLEX company profile (Coolex_Profile_Presentation.pdf).
 *  Items marked "CONFIRM" were not stated in the brochure and need sign-off.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "COOLEX",
  legalName: "COOLEX",
  tagline: "The Air Conditioning Solution",
  motto: "Comfort, quality & value. Every time.",
  dealer: "Authorised Daikin Dealer",
  description:
    "Authorised Daikin dealer in Mumbai since 2009, also supplying other leading brands. Installation, AMC, repairs, gas refilling, ducting, chilled water and VRV systems for homes, businesses and industry, with service across India.",

  /** Production URL, no trailing slash. Used for SEO, sitemap and Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.coolex.in",

  /** Primary service area — drives local SEO copy and LocalBusiness schema. */
  location: {
    city: "Mumbai",
    region: "Maharashtra",
    country: "IN",
    postalCode: "400102",
    street: "Shop No. 2, Bldg 15, Amrut Nagar, Jogeshwari (W)",
    locality: "Jogeshwari West",
    /** Shown in the footer and used in search-engine data. */
    serviceAreas: ["Mumbai", "PAN India projects"],
    /** Used for the Google Maps embed (approximate — the embed needs an address, not a share link). */
    mapQuery: "Amrut Nagar, Jogeshwari West, Mumbai 400102",
    /** Exact shop pin, used for "Get directions" links. */
    mapLink: "https://maps.app.goo.gl/xzu7DT231mJrh2Nt8",
    geo: { lat: 0, lng: 0 },
  },

  contact: {
    /** Office line — the main number shown across the site. */
    phone: "+91 86552 58355",
    phoneHref: "+918655258355",
    /** WhatsApp number (Rehan K.), digits only with country code. */
    whatsapp: "919967248355",
    /** Sales enquiries. */
    email: "coolexsales09@gmail.com",
    emailAlt: "coolex09@rediffmail.com",
    hours: "Mon–Sat, 9:00 am – 7:00 pm",
    team: [
      { name: "Rehan K.", phone: "+91 99672 48355", phoneHref: "+919967248355" },
      { name: "Nitin L.", phone: "+91 77385 53399", phoneHref: "+917738553399" },
    ],
  },

  /** Add facebook / linkedin / youtube URLs here when available; empty ones are hidden. */
  social: {
    instagram: "https://www.instagram.com/coolex.air/",
  } as Partial<Record<"instagram" | "facebook" | "linkedin" | "youtube", string>>,

  foundedYear: 2009 as number | null,

  /** Default WhatsApp greeting (pre-filled when a visitor taps the WhatsApp button). */
  whatsappMessage:
    "Hello COOLEX, I'd like to enquire about air conditioning. Please call me back.",

  /**
   * Optional: where enquiry forms are POSTed as JSON.
   * Works with Formspree, Web3Forms, Getform, a CRM webhook or your own API.
   * If empty, enquiries are handed to WhatsApp with all details pre-filled.
   */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
} as const;

export const yearsInBusiness = () =>
  site.foundedYear ? new Date().getFullYear() - site.foundedYear : null;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());
