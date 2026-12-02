import { PageHero } from "./PageHero";

export function LegalPage({
  title, path, updated, sections,
}: { title: string; path: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ name: title, path }]} />
      <section className="bg-white py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm text-slate">Last updated: {updated}</p>
              <nav aria-label="On this page" className="mt-8 hidden lg:block">
                <ul className="space-y-2 text-sm">
                  {sections.map((s, i) => (
                    <li key={s.h}><a href={`#s${i}`} className="text-slate hover:text-electric">{s.h}</a></li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
          <article className="max-w-[68ch] lg:col-span-9">
            {sections.map((s, i) => (
              <section key={s.h} id={`s${i}`} className="scroll-mt-28 border-b border-line py-8 first:pt-0 last:border-0">
                <h2 className="heading text-2xl text-navy">{s.h}</h2>
                {s.p.map((p, k) => (
                  <p key={k} className="mt-4 leading-relaxed text-slate">{p}</p>
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
