"use client";

import { usePathname } from "next/navigation";
import { bare, langOf, to } from "@/lib/lang";

// Digambar sendiri: Windows tidak menampilkan emoji bendera.
const FLAG = {
  en: (
    <>
      <path fill="#fff" d="M0 0h26v18H0z" />
      <path stroke="#b9303f" strokeWidth="2" d="M0 1h26M0 5h26M0 9h26M0 13h26M0 17h26" />
      <path fill="#2f3f73" d="M0 0h12v10H0z" />
      <path stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="0 3" d="M3 2.5h6.1M3 5h6.1M3 7.5h6.1" />
    </>
  ),
  id: (
    <>
      <path fill="#fff" d="M0 0h26v18H0z" />
      <path fill="#d5333f" d="M0 0h26v9H0z" />
    </>
  ),
};

/** Bendera bahasa yang sedang dipakai; kliknya membuka halaman yang sama dalam bahasa lain. */
export default function LangSwitch() {
  const path = usePathname();
  const now = langOf(path);
  const next = now === "en" ? "id" : "en";
  const label = next === "id" ? "Ganti ke Bahasa Indonesia" : "Switch to English";
  // tautan biasa: kedua bahasa punya kerangka sendiri
  return (
    <a className="lang" href={to(next, bare(path))} hrefLang={next} lang={next} title={label} aria-label={label}>
      <svg viewBox="0 0 26 18" aria-hidden="true">{FLAG[now]}</svg>
    </a>
  );
}
