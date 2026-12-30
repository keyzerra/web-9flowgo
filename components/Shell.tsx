import "@/app/globals.css";
import "@/app/motion.css";
import localFont from "next/font/local";
import type { Lang } from "@/lib/lang";
import Header from "./Header";
import ScrollFx from "./ScrollFx";

const outfit = localFont({
  src: [
    { path: "../app/fonts/outfit-400.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/outfit-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-outfit",
  display: "swap",
});

// Sebelum halaman digambar: pakai tema yang tersimpan.
const theme = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

/** Kerangka tiap halaman; dipakai kedua bahasa dan halaman 404. */
export default function Shell({ lang, lost, children }: { lang: Lang; lost?: boolean; children: React.ReactNode }) {
  return (
    <html lang={lang} className={outfit.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
      </head>
      <body>
        <a className="skip-link" href="#isi">{lang === "id" ? "Langsung ke isi" : "Skip to content"}</a>
        <Header lang={lang} lost={lost} />
        {children}
        <ScrollFx />
      </body>
    </html>
  );
}
