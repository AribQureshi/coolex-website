import { images } from "@/content/images";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { CTA } from "@/components/sections/CTA";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery",
  description: "Photos of COOLEX installations: Daikin VRV, cassette and ducting work in retail showrooms and offices.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        lede="Photos from COOLEX installations. Tap any photo to view it full screen."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
        image={images.clShowroomWide}
      />
      <section className="bg-white py-20 md:py-28">
        <div className="wrap"><GalleryGrid /></div>
      </section>
      <div className="pb-20 md:pb-28"><CTA /></div>
    </>
  );
}
