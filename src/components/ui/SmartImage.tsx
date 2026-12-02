"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * next/image with a shimmer while loading and a branded fallback if the
 * source fails — so a missing photo never shows as a broken image.
 * Set `fade={false}` for above-the-fold (LCP) images.
 */
export function SmartImage({ className = "", alt, fade = true, ...props }: ImageProps & { fade?: boolean }) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const ref = useRef<HTMLImageElement>(null);

  // Images served from cache can finish before hydration attaches onLoad.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setState(img.naturalWidth > 0 ? "ready" : "error");
  }, []);

  const visible = !fade || state === "ready";

  return (
    <>
      {state !== "ready" && (
        <span
          aria-hidden
          className={`absolute inset-0 flex items-center justify-center ${
            state === "error" ? "bg-gradient-to-br from-navy-2 to-ink" : "skeleton"
          }`}
        >
        </span>
      )}
      {state !== "error" && (
        <Image
          ref={ref}
          alt={alt}
          className={`${className} transition-opacity duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setState("ready")}
          onError={() => setState("error")}
          {...props}
        />
      )}
    </>
  );
}
