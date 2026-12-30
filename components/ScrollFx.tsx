"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Memunculkan elemen [data-reveal] sekali, saat pertama terlihat. */
export default function ScrollFx() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.shown = "true";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
