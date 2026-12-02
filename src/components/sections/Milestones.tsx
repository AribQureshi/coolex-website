import { milestones } from "@/content/catalog";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

/** Timeline from the company profile — a real sequence, ordered by year. */
export function Milestones({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <Stagger as="ol" className="relative grid gap-10 md:grid-cols-4 md:gap-6">
      <span aria-hidden className={`absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px md:left-0 md:top-[7px] md:h-px md:w-full ${dark ? "bg-white/15" : "bg-line"}`} />
      {milestones.map((m) => (
        <StaggerItem as="li" key={m.year} className="relative pl-8 md:pl-0 md:pt-10">
          <span aria-hidden className="absolute left-0 top-1 size-[15px] rounded-full border-[3px] border-cyan bg-navy md:top-0" />
          <p className="display tabular text-3xl text-cyan">{m.year}</p>
          <h3 className={`heading mt-3 text-xl ${dark ? "text-white" : "text-navy"}`}>{m.title}</h3>
          <p className={`mt-2 text-[15px] leading-relaxed ${dark ? "text-white/65" : "text-slate"}`}>{m.body}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
