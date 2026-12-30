"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { to } from "@/lib/lang";
import { tools } from "@/lib/site";
import Icon from "./Icon";
import { useLang } from "./useLang";

const TEXT = {
  en: { keep: "Keep using", apply: "Pick a model in the dashboard, then click Apply. 9FlowGo fills in the settings:", install: "Don't have it yet? Install it from the dashboard.", guide: "Read the guide", board: "tools ready to connect" },
  id: { keep: "Tetap pakai", apply: "Pilih modelnya di dashboard, lalu klik Terapkan. 9FlowGo yang mengisi pengaturannya:", install: "Belum punya? Bisa dipasang dari dashboard.", guide: "Lihat panduannya", board: "tool yang siap disambungkan" },
};

const GUIDES: Record<string, string> = { "Claude Code": "claude-code", Codex: "codex", Odysseus: "odysseus" };

/** Papan semua tool; yang dipilih menunjukkan cara tersambungnya. */
export default function ToolBoard() {
  const lang = useLang();
  const t = TEXT[lang];
  const [at, setAt] = useState(0);
  const [touched, setTouched] = useState(false);
  const section = useRef<HTMLElement>(null);
  const tool = tools[at];

  // berganti sendiri selama terlihat, sampai pengunjung memilih
  useEffect(() => {
    if (touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const seen = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => setAt((i) => (i + 1) % tools.length), 2600);
    }, { threshold: 0.4 });
    if (section.current) seen.observe(section.current);
    return () => {
      clearInterval(timer);
      seen.disconnect();
    };
  }, [touched]);

  function pick(i: number) {
    setTouched(true);
    setAt(i);
  }

  return (
    <section ref={section} className="tools" data-reveal="self" aria-labelledby="judul-tool">
      <div className="wrap tools__inner">
        <div onPointerEnter={() => setTouched(true)} onFocus={() => setTouched(true)}>
          <h2 id="judul-tool" data-reveal>
            {t.keep} <span key={tool.name}>{tool.name}.</span>
          </h2>
          <div className="tools__how" key={tool.name}>
            {tool.writes ? (
              <>
                <p>{t.apply}</p>
                <code>{tool.writes}</code>
              </>
            ) : (
              <p>{tool.how?.[lang]}</p>
            )}
            {tool.installs && (
              <p className="tools__install">
                <Icon name="download" />
                {t.install}
              </p>
            )}
            <Link className="tools__link" href={to(lang, `/docs/${GUIDES[tool.name] ?? "other-tools"}/`)}>
              {t.guide}
            </Link>
          </div>
        </div>
        <ul className="board" data-reveal="stagger" aria-label={`${tools.length} ${t.board}`}>
          {tools.map(({ icon, name }, i) => (
            <li key={name}>
              <button
                type="button"
                aria-label={name}
                aria-pressed={i === at}
                onClick={() => pick(i)}
                onFocus={() => pick(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
              >
                {icon ? <img src={`/tool/${icon}.webp`} alt="" width={56} height={56} loading="lazy" /> : <span className="board__icon"><Icon name="sailing" /></span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
