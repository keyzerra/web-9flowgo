import Link from "next/link";
import { to, type Lang } from "@/lib/lang";
import Icon from "./Icon";

// [gambar, nama halaman, panduannya]
const COLUMNS = [
  [
    ["combos-terang", "combo", "combos"],
    ["token-saver-gelap", "saver", "token-saver"],
    ["playground-terang", "playground", "providers"],
    ["quota-gelap", "quota", "usage-and-quota"],
  ],
  [
    ["usage-gelap", "usage", "usage-and-quota"],
    ["cli-tools-terang", "tools", "other-tools"],
    ["claude-code-gelap", "claude", "claude-code"],
    ["providers-terang", "providers", "providers"],
  ],
  [
    ["quota-terang", "quota", "usage-and-quota"],
    ["playground-gelap", "playground", "providers"],
    ["arena-terang", "arena", "providers"],
    ["cli-tools-gelap", "tools", "other-tools"],
  ],
  [
    ["providers-gelap", "providers", "providers"],
    ["usage-terang", "usage", "usage-and-quota"],
    ["combos-gelap", "combo", "combos"],
    ["media-image-terang", "media", "providers"],
  ],
] as const;

const TEXT = {
  en: { combo: "Combos", saver: "Token Saver", quota: "Quota Tracker", usage: "Usage", tools: "CLI Tools", providers: "Providers", arena: "Battle Model Arena", media: "Media Providers", playground: "Playground", claude: "Claude Code", hint: "Click any window" },
  id: { combo: "Combo", saver: "Penghemat Token", quota: "Pelacak Kuota", usage: "Penggunaan", tools: "Alat CLI", providers: "Penyedia", arena: "Arena Adu Model", media: "Penyedia Media", playground: "Playground", claude: "Claude Code", hint: "Klik jendela mana pun" },
};

/** Dinding jendela dashboard di pembuka. Untuk mata dan tetikus saja: panduannya juga ada di menu. */
export default function ScreenWall({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <div className="wall" aria-hidden="true">
      <div className="wall__plane">
        {COLUMNS.map((column, c) => (
          <div className="wall__column" key={c}>
            {/* tiga salinan: satu di layar, dua menutup sisanya selama kolom bergeser */}
            {[...column, ...column, ...column].map(([image, name, doc], i) => (
              <Link key={i} href={to(lang, `/docs/${doc}/`)} tabIndex={-1} prefetch={false} draggable={false}>
                <img src={`/layar/${lang}/${image}.webp`} alt="" width={720} height={405} fetchPriority="low" decoding="async" draggable={false} />
                <span>{t[name]}</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
      <p className="wall__hint">{t.hint} <Icon name="arrow_forward" /></p>
    </div>
  );
}
