import Link from "next/link";
import { site } from "@/config/site";

/** Official COOLEX wordmark (vector, traced from the company logo). Files live in /public/brand. */
export function Wordmark({ className = "h-8 w-auto" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/coolex-wordmark.svg" alt="COOLEX" width={588} height={90} className={className} />;
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="flex flex-col leading-none" aria-label={`${site.name}, home`}>
      <Wordmark className="h-[30px] w-auto md:h-[34px]" />
      <span className={`mt-1.5 pl-[26px] text-[11px] font-bold tracking-[0.01em] md:pl-[30px] ${tone === "light" ? "text-white/80" : "text-navy"}`}>
        The Air-conditioning Solution
      </span>
    </Link>
  );
}
