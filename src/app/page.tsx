import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { FitoutReveal } from "@/components/sections/FitoutReveal";
import { TonnageCalculator } from "@/components/sections/TonnageCalculator";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Stats } from "@/components/sections/Stats";
import { Industries } from "@/components/sections/Industries";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { FeaturedProjects, ProjectPhotoGrid } from "@/components/sections/ProjectsGallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Intro />
      <Stats />
      <ServicesGrid />
      <Industries />
      <ProductShowcase />
      <TonnageCalculator />
      <section className="bg-white py-24 md:py-32" aria-labelledby="projects-title">
        <div className="wrap">
          <SectionHeading
            title={<span id="projects-title">Projects that prove the work</span>}
            lede="From a 25,000 sq ft bank to a 360 HP design-and-build for a jewellery brand, delivered with precision and a focus on occupant comfort."
            action={<ButtonLink href="/projects" variant="outline">View projects</ButtonLink>}
          />
          <div className="mt-14"><FeaturedProjects /></div>
          <div className="mt-4"><ProjectPhotoGrid limit={4} exclude="clTwinCassettes" /></div>
        </div>
      </section>
      <FitoutReveal />
      <WhyUs />
      <Process />
      <Testimonials />
      <div className="py-20 md:py-28">
        <CTA />
      </div>
    </>
  );
}
