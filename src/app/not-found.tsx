import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[80svh] items-center overflow-hidden bg-ink text-white">
      <div aria-hidden className="isobars absolute inset-0 -z-10" />
      <div className="wrap py-40">
        <p className="display tabular text-[clamp(6rem,20vw,14rem)] text-white/10">404</p>
        <h1 className="heading -mt-6 text-4xl md:text-5xl">This page has gone off the grid</h1>
        <p className="mt-4 max-w-md text-lg text-white/65">The link may be broken or the page may have moved. Try the homepage or explore our services.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg">Go to homepage</ButtonLink>
          <ButtonLink href="/services" size="lg" variant="outline-light">Our services</ButtonLink>
        </div>
      </div>
    </section>
  );
}
