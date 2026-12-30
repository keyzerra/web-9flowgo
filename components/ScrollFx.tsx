"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Memunculkan elemen [data-reveal] sekali, saat pertama terlihat (gayanya di app/motion.css).
 * data-reveal="stagger": anak-anaknya muncul berurutan. "self": hanya diberi tanda, gerakannya diatur sendiri.
 */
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
      { rootMargin: "0px 0px -6% 0px" },
    );
    // isi panduan berasal dari Markdown: yang masih di bawah layar ikut dimunculkan
    document.querySelectorAll<HTMLElement>(".prose > *, .doc__next").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) el.dataset.reveal = "";
    });
    document.querySelectorAll<HTMLElement>('[data-reveal="stagger"]').forEach((el) =>
      [...el.children].forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(i))),
    );
    document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
