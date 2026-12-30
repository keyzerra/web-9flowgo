"use client";

import { useEffect } from "react";

/** Tombol salin di blok kode, dan penanda bagian yang sedang dibaca. */
export default function DocsFx() {
  useEffect(() => {
    const click = async (e: MouseEvent) => {
      const button = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-copy]");
      if (!button) return;
      const code = button.parentElement!.querySelector("code")!;
      try {
        await navigator.clipboard.writeText(code.innerText);
        const label = button.querySelector("span")!;
        const before = label.textContent;
        if ("done" in button.dataset) return;
        label.textContent = button.dataset.copy!;
        button.dataset.done = "";
        setTimeout(() => {
          label.textContent = before;
          delete button.dataset.done;
        }, 2000);
      } catch {
        getSelection()?.selectAllChildren(code);
      }
    };
    document.addEventListener("click", click);

    const links = [...document.querySelectorAll<HTMLAnchorElement>(".toc a[href^='#']")];
    const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter((h) => !!h);
    let frame = 0;
    const mark = () => {
      frame = 0;
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      let now = heads.findLastIndex((h) => h.getBoundingClientRect().top < 140);
      if (end && scrollY > 0) {
        // di ujung halaman beberapa bagian terlihat sekaligus: dahulukan yang diklik
        const asked = heads.findIndex((h) => `#${h.id}` === decodeURIComponent(location.hash));
        now = asked >= 0 && heads[asked].getBoundingClientRect().top >= 0 ? asked : heads.length - 1;
      }
      links.forEach((a, i) => (i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    };
    const scroll = () => (frame ||= requestAnimationFrame(mark));
    mark();
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      document.removeEventListener("click", click);
      removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
