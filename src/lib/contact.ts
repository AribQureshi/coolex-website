import { site } from "@/config/site";

export const whatsappLink = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;

export const telLink = `tel:${site.contact.phoneHref}`;
export const mailLink = (subject = `Enquiry for ${site.name}`) =>
  `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`;

export const mapEmbed = (q: string = site.location.mapQuery) => {
  const query = /^\[.*\]$/.test(q.trim()) ? "India" : q;
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=${query === "India" ? 4 : 15}&output=embed`;
};

export const mapDirections = () => site.location.mapLink;
