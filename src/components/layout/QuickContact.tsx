"use client";

import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";
import { FileText, Phone } from "lucide-react";
import { telLink, whatsappLink } from "@/lib/contact";

function WhatsAppGlyph({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3Z" />
    </svg>
  );
}

/**
 * Desktop: floating WhatsApp button (appears after a little scroll).
 * Mobile: a slim bottom bar with Call · WhatsApp · Quote — always within thumb reach.
 */
export function QuickContact() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 320));

  return (
    <>
      <motion.a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        initial={false}
        animate={show ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 12 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        style={{ pointerEvents: show ? "auto" : "none" }}
        className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-[#1fa855] py-3 pl-3 pr-3 text-white shadow-[0_12px_32px_-10px_rgb(31_168_85/0.7)] transition-[padding] duration-300 hover:pr-5 md:flex"
      >
        <WhatsAppGlyph className="size-7" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-medium transition-[max-width] duration-500 ease-out-soft group-hover:max-w-40">
          Chat on WhatsApp
        </span>
      </motion.a>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <a href={telLink} className="flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium text-navy">
          <Phone className="size-5" aria-hidden /> Call
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium text-[#178a45]"
        >
          <WhatsAppGlyph className="size-5" /> WhatsApp
        </a>
        <Link href="/quote" className="flex h-16 flex-col items-center justify-center gap-1 bg-cyan text-xs font-semibold text-ink">
          <FileText className="size-5" aria-hidden /> Free quote
        </Link>
      </nav>
    </>
  );
}
