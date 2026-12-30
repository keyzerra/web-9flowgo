import Link from "next/link";
import { to, type Lang } from "@/lib/lang";
import { homeGraph } from "@/lib/schema";
import { tools } from "@/lib/site";
import Closing from "./Closing";
import Icon from "./Icon";
import JsonLd from "./JsonLd";
import InstallCommand from "./InstallCommand";
import QuotaBars from "./QuotaBars";
import ScreenWall from "./ScreenWall";
import ShareLink from "./ShareLink";
import Steps from "./Steps";
import ToolBoard from "./ToolBoard";

const TEXT = {
  en: {
    title: "Hit the limit,",
    fill: ["keep", "coding."],
    lede: "A free, open source AI gateway on your own computer. One address for 90+ providers, and when an account hits its limit, 9FlowGo moves straight to a backup.",
    how: "How to install",
    facts: ["providers", "coding tools", "languages"],
    quota: "One runs dry, the next one flows.",
    quotaText: "Without a backup, your work stops with the limit. With 9FlowGo, the next account picks it up.",
    steps: "Three steps, then forget about it.",
  },
  id: {
    title: "Limit habis, ngoding",
    fill: ["jalan", "terus."],
    lede: "Gateway AI gratis dan open source di komputermu sendiri. Satu alamat untuk 90+ provider, dan saat satu akun kena limit, 9FlowGo langsung pindah ke cadangan.",
    how: "Cara memasang",
    facts: ["provider", "tool coding", "bahasa"],
    quota: "Satu habis, yang lain mengalir.",
    quotaText: "Tanpa cadangan, kerjaanmu berhenti bersama limitnya. Dengan 9FlowGo, akun berikutnya melanjutkan.",
    steps: "Tiga langkah, lalu lupakan.",
  },
};

export default function Home({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const numbers: [number, string][] = [[90, "+"], [tools.length, ""], [35, ""]];
  return (
    <>
      <JsonLd data={homeGraph(lang)} />
      <main id="isi">
        <section className="hero">
          <div className="wrap hero__inner">
            <div className="hero__text">
              <h1>
                {t.title}{" "}
                <span>
                  {t.fill.map((w) => (
                    <span className="fill" key={w}>
                      <span data-text={w}>{w}</span>{" "}
                    </span>
                  ))}
                </span>
              </h1>
              <p className="hero__lede">{t.lede}</p>
              <InstallCommand>
                <div className="actions">
                  <Link className="btn" href={to(lang, "/docs/install/")}><Icon name="download" />{t.how}</Link>
                  <ShareLink />
                </div>
              </InstallCommand>
              <dl className="hero__facts">
                {t.facts.map((name, i) => (
                  <div key={name} style={{ "--i": i } as React.CSSProperties}>
                    <dt>{name}</dt>
                    <dd className="count" data-end={numbers[i][1]} style={{ "--n": numbers[i][0] } as React.CSSProperties}>{numbers[i]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <ScreenWall lang={lang} />
        </section>

        <ToolBoard />

        <section className="wrap section" id="how-it-works">
          <div className="section__head" data-reveal="stagger">
            <h2>{t.quota}</h2>
            <p>{t.quotaText}</p>
          </div>
          <QuotaBars lang={lang} />
        </section>

        <section className="wrap section">
          <h2 data-reveal>{t.steps}</h2>
          <Steps lang={lang} />
        </section>
      </main>
      <Closing lang={lang} />
    </>
  );
}
