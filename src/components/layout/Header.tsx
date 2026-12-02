"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/config/site";
import { telLink } from "@/lib/contact";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on route change (render-time state sync); lock scroll while open.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out-soft ${
          open
            ? "bg-white shadow-[0_1px_0_0_var(--color-line)]"
            : solid
            ? "bg-white/85 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
        }`}
      >
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <Logo tone={solid ? "dark" : "light"} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative rounded-md px-3.5 py-2 text-[15px] font-medium transition-colors duration-300 ${
                        solid ? "text-navy/75 hover:text-navy" : "text-white/75 hover:text-white"
                      } ${active ? (solid ? "!text-navy" : "!text-white") : ""}`}
                    >
                      {item.label}
                      {active && (
                        <motion.span
                          layoutId="nav-underline"
                          className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full ${solid ? "bg-electric" : "bg-cyan"}`}
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telLink}
              className={`hidden items-center gap-2 rounded-lg px-3 py-2 text-[15px] font-medium transition-colors xl:flex ${
                solid ? "text-navy hover:bg-mist" : "text-white hover:bg-white/10"
              }`}
            >
              <Phone className="size-4" aria-hidden />
              <span className="tabular">{site.contact.phone}</span>
            </a>
            <span className="hidden sm:block"><ButtonLink href="/quote">Get a quote</ButtonLink></span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`grid size-11 place-items-center rounded-lg transition-colors lg:hidden ${
                solid ? "text-navy hover:bg-mist" : "text-white hover:bg-white/10"
              }`}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[76px] overflow-y-auto bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="wrap flex min-h-full flex-col py-6">
              <ul className="divide-y divide-line border-y border-line">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.35 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`heading flex items-center justify-between py-4 text-2xl ${
                        isActive(item.href) ? "text-electric" : "text-navy"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto grid gap-3 pt-8">
                <ButtonLink href="/quote" size="lg">Get a free quote</ButtonLink>
                <a href={telLink} className="flex h-14 items-center justify-center gap-2 rounded-lg border border-line font-medium text-navy">
                  <Phone className="size-4" aria-hidden /> Call {site.contact.phone}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
