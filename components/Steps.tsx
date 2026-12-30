import type { Lang } from "@/lib/lang";
import Icon from "./Icon";

const TEXT = {
  en: [
    ["Install", "One command in the terminal. No administrator rights, and nothing to set up first."],
    ["Connect your accounts", "Sign in with the accounts you already have, or paste an API key."],
    ["Point your tools at it", "Pick a tool in the dashboard and click Apply. They all use the same address."],
  ],
  id: [
    ["Pasang", "Satu perintah di terminal. Tidak perlu hak administrator, dan tidak ada yang harus disiapkan dulu."],
    ["Sambungkan akun", "Masuk dengan akun yang sudah kamu punya, atau tempel API key."],
    ["Arahkan tool-mu", "Pilih tool-nya di dashboard, lalu klik Terapkan. Semuanya memakai satu alamat yang sama."],
  ],
};
const ICONS = ["download", "person_add", "terminal"] as const;
const LOGOS = ["claude", "codex", "gemini", "deepseek", "copilot"];

/** Tiga langkah di sepanjang satu pipa; airnya turun mengikuti gulir. */
export default function Steps({ lang }: { lang: Lang }) {
  const shows = [
    <code key="0">curl -fsSL …/install.sh | sh</code>,
    <span key="1" className="pipe__logos">
      {LOGOS.map((l, i) => <img key={l} style={{ "--i": i } as React.CSSProperties} src={`/tool/${l}.webp`} alt="" width={32} height={32} loading="lazy" />)}
      90+
    </span>,
    <code key="2">http://127.0.0.1:20128/v1</code>,
  ];
  return (
    <ol className="pipe">
      {TEXT[lang].map(([title, text], i) => (
        <li key={title}>
          <span className="pipe__joint" data-reveal="pop"><Icon name={ICONS[i]} /></span>
          <div className="pipe__text" data-reveal>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
          <div className="pipe__show" aria-hidden="true" data-reveal="right">{shows[i]}</div>
        </li>
      ))}
    </ol>
  );
}
