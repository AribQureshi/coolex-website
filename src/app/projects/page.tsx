import { images } from "@/content/images";
import { PageHero } from "@/components/layout/PageHero";
import { FeaturedProjects, ProjectPhotoGrid } from "@/components/sections/ProjectsGallery";
import { Milestones } from "@/components/sections/Milestones";
import { Industries } from "@/components/sections/Industries";
import { CTA } from "@/components/sections/CTA";
import { ButtonLink } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Projects",
  description: "COOLEX air conditioning projects: Unity Small Finance Bank (25,000 sq ft), BNM Jewellers (360 HP design-and-build), retail stores and corporate offices.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Projects"
        lede="Banks, retail brands, corporate offices and premium homes. Over 2,500 air conditioning units installed since 2009."
        crumbs={[{ name: "Projects", path: "/projects" }]}
        image={images.projSpiral}
      />
      <section className="bg-white py-20 md:py-28" aria-labelledby="featured-title">
        <div className="wrap">
          <h2 id="featured-title" className="heading text-3xl text-navy md:text-4xl">Featured projects</h2>
          <div className="mt-10"><FeaturedProjects /></div>
        </div>
      </section>
      <section className="bg-frost py-20 md:py-28" aria-labelledby="glimpse-title">
        <div className="wrap">
          <h2 id="glimpse-title" className="heading text-3xl text-navy md:text-4xl">A glimpse of our work</h2>
          <p className="mt-3 max-w-xl text-lg text-slate">VRV, cassette and ducting work from recent retail and commercial projects.</p>
          <div className="mt-10"><ProjectPhotoGrid limit={6} exclude="clTwinCassettes" /></div>
          <div className="mt-8"><ButtonLink href="/gallery" variant="outline">See all project photos</ButtonLink></div>
        </div>
      </section>
      <section className="bg-white py-20 md:py-28" aria-labelledby="ms-title">
        <div className="wrap">
          <h2 id="ms-title" className="heading text-3xl text-navy md:text-4xl">Milestones</h2>
          <div className="mt-12"><Milestones /></div>
        </div>
      </section>
      <Industries />
      <div className="pb-20 md:pb-28"><CTA title="Planning a project of your own?" /></div>
    </>
  );
}
