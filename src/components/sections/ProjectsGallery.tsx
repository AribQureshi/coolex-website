import { featuredProjects, projectPhotos } from "@/content/catalog";
import { images } from "@/content/images";
import { SmartImage } from "@/components/ui/SmartImage";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

/** Real COOLEX project photographs in an asymmetric grid. */
export function ProjectPhotoGrid({ limit, exclude }: { limit?: number; exclude?: string }) {
  const all = exclude ? projectPhotos.filter((p) => p.image !== exclude) : projectPhotos;
  const list = limit ? all.slice(0, limit) : all;
  return (
    <Stagger as="ul" className="grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-4 md:gap-4">
      {list.map((p, i) => {
        const img = images[p.image];
        // Fixed bento pattern that tiles cleanly for 4 or 6 photos.
        const span = ["col-span-2 row-span-2", "", "row-span-2", "", "col-span-2", "col-span-2"][i] ?? "";
        return (
          <StaggerItem as="li" key={p.image} className={`group relative overflow-hidden rounded-2xl bg-navy ${span}`}>
            <SmartImage src={img.src} alt={img.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.06]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
            <p className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white md:p-5">{p.caption}</p>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

/** Named projects from the company's milestones. */
export function FeaturedProjects() {
  return (
    <Stagger as="ul" className="grid gap-4 md:grid-cols-3">
      {featuredProjects.map((p) => {
        const img = p.image ? images[p.image] : null;
        return (
          <StaggerItem as="li" key={p.title} className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl bg-navy p-7 text-white">
            {img ? (
              <>
                <SmartImage src={img.src} alt={img.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.05]" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
              </>
            ) : (
              <div aria-hidden className="isobars absolute inset-0 opacity-70" />
            )}
            <div className="relative">
              <div className="flex items-center gap-2 text-sm">
                <span className="glass rounded-full px-3 py-1 font-medium">{p.category}</span>
                {p.year && <span className="tabular text-white/60">{p.year}</span>}
              </div>
              <h3 className="heading mt-4 text-2xl">{p.title}</h3>
              {p.location && <p className="mt-1 text-sm text-cyan">{p.location}</p>}
              <p className="mt-2 text-white/75">{p.detail}</p>
              {p.scope && <p className="mt-3 border-t border-white/15 pt-3 text-sm text-white/65">{p.scope}</p>}
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
