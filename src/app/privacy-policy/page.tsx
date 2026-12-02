import { site } from "@/config/site";
import { LegalPage } from "@/components/layout/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacy Policy", description: `How ${site.name} collects, uses and protects your information.`, path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy-policy"
      updated="November 2026"
      sections={[
        { h: "Who we are", p: [`This website is operated by ${site.legalName} ("we", "us"). This policy explains what information we collect through this website and how we use it.`] },
        { h: "Information we collect", p: ["When you submit an enquiry or quote request we collect the details you provide: your name, phone number, email address, location, the service you are interested in and any message you include.", "Like most websites, our hosting provider may automatically record technical information such as your IP address, browser type and pages visited."] },
        { h: "How we use it", p: ["We use your details only to respond to your enquiry, arrange site visits, prepare quotations and provide the services you request. We do not sell your personal information."] },
        { h: "WhatsApp and third-party services", p: ["If you contact us through WhatsApp, your messages are also subject to WhatsApp's own privacy policy. Our contact page embeds Google Maps, which may set cookies as described in Google's privacy policy."] },
        { h: "Retention and security", p: ["We keep enquiry information only as long as needed to serve you and meet legal obligations, and we take reasonable measures to protect it."] },
        { h: "Your rights", p: [`You can ask us to access, correct or delete your information at any time by emailing ${site.contact.email}.`] },
        { h: "Contact", p: [`Questions about this policy can be sent to ${site.contact.email} or by calling ${site.contact.phone}.`] },
      ]}
    />
  );
}
