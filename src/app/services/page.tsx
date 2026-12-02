import { PageHero } from "@/components/layout/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Process } from "@/components/sections/Process";
import { CTA } from "@/components/sections/CTA";
import { ButtonLink } from "@/components/ui/Button";
import { images } from "@/content/images";
import { pageMeta, inCity } from "@/lib/seo";

export const metadata = pageMeta({
  title: `AC & HVAC Services${inCity}`,
  description: `AC installation, repair, AMC, gas refilling, VRV/VRF, central AC and ducting services${inCity} for homes and businesses.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Air conditioning services, start to finish"
        lede="Installation, repair, maintenance and complete HVAC engineering — delivered by one accountable team for homes, offices and industry."
        crumbs={[{ name: "Services", path: "/services" }]}
        image={images.vrvInstall}
      >
        <ButtonLink href="/quote" size="lg">Get a free quote</ButtonLink>
      </PageHero>
      <ServicesGrid showHeading={false} />
      <Process />
      <div className="py-20 md:py-28">
        <CTA />
      </div>
    </>
  );
}
