import { site } from "@/config/site";
import { LegalPage } from "@/components/layout/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms & Conditions", description: `Terms for using the ${site.name} website and services.`, path: "/terms" });

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & conditions"
      path="/terms"
      updated="November 2026"
      sections={[
        { h: "Using this website", p: ["The information on this website is provided for general guidance. Product capacities and specifications are typical ranges; exact specifications depend on the manufacturer and model quoted."] },
        { h: "Quotations", p: ["Quotations are valid for the period stated on each quotation. Prices may change if the site conditions differ from those described or surveyed."] },
        { h: "Installation and service", p: ["Work is carried out as described in the accepted quotation. Additional work required on site will be explained and approved by you before it is carried out."] },
        { h: "Warranty", p: ["Equipment is covered by the manufacturer's warranty. Any workmanship warranty is as stated on your quotation or invoice. Warranty does not cover damage from misuse, voltage fluctuation or unauthorised repairs."] },
        { h: "Payments", p: ["Payment terms, including any advance and milestone payments, are stated on each quotation."] },
        { h: "Liability", p: ["To the extent permitted by law, our liability is limited to the value of the services provided under the relevant quotation."] },
        { h: "Governing law", p: [`These terms are governed by the laws of India. Disputes are subject to the jurisdiction of the courts at ${site.location.city}.`] },
      ]}
    />
  );
}
