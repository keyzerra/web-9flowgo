"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { to } from "@/lib/lang";
import Icon from "./Icon";
import { useLang } from "./useLang";

const TEXT = {
  en: { search: "Search", inDocs: "Search the docs", hint: "Search, for example: limit, Codex, password", words: "Search words", results: "Results", failed: "Search could not load. Check your connection, then open it again.", none: "Nothing matches. Try another word.", close: "Close" },
  id: { search: "Cari", inDocs: "Cari di panduan", hint: "Cari, misalnya: limit, Codex, kata sandi", words: "Kata yang dicari", results: "Hasil", failed: "Pencarian gagal dimuat. Periksa koneksimu, lalu buka lagi.", none: "Tidak ada yang cocok. Coba kata lain.", close: "Tutup" },
};

type Entry = { page: string; title: string; path: string; text: string };

function rank(all: Entry[], query: string): Entry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return all
    .map((e) => {
      const title = `${e.title} ${e.page}`.toLowerCase();
      const text = e.text.toLowerCase();
      let score = 0;
      for (const w of words) {
        if (e.title.toLowerCase().startsWith(w)) score += 6;
        else if (title.includes(w)) score += 4;
        else if (text.includes(w)) score += 1;
        else return { e, score: 0 };
      }
      return { e, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((x) => x.e);
}

/** Potongan kalimat di sekitar kata yang dicari. */
function around(text: string, query: string) {
  const at = text.toLowerCase().indexOf(query.toLowerCase().split(/\s+/)[0]);
  // dipotong di antara kata
  const from = at > 40 ? text.indexOf(" ", at - 40) + 1 : 0;
  const end = text.length > from + 110 ? text.lastIndexOf(" ", from + 110) : text.length;
  return (from > 0 ? "… " : "") + text.slice(from, end) + (end < text.length ? " …" : "");
}

export default function DocsSearch() {
  const lang = useLang();
  const t = TEXT[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [all, setAll] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const found = useMemo(() => rank(all ?? [], query), [all, query]);

  function open() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    if (!all) {
      setFailed(false);
      fetch(to(lang, "/docs/search.json")).then((r) => r.json()).then(setAll).catch(() => setFailed(true));
    }
  }

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.("input, textarea, [contenteditable]");
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        open();
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });

  function go(e: Entry) {
    dialog.current?.close();
    setQuery("");
    router.push(e.path);
  }

  return (
    <>
      <button type="button" className="search-button" onClick={open}>
        <Icon name="search" />
        {t.search} <kbd>Ctrl K</kbd>
      </button>
      <dialog ref={dialog} className="search" aria-label={t.inDocs} onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div className="search__box">
          <input
            autoFocus
            type="search"
            placeholder={t.hint}
            aria-label={t.words}
            role="combobox"
            aria-expanded={found.length > 0}
            aria-controls="hasil-cari"
            aria-activedescendant={found[at] ? `hasil-${at}` : undefined}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setAt(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setAt((n) => Math.min(n + 1, found.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setAt((n) => Math.max(n - 1, 0)); }
              if (e.key === "Enter" && found[at]) go(found[at]);
            }}
          />
          <ul id="hasil-cari" role="listbox" aria-label={t.results}>
            {found.map((e, i) => (
              <li key={e.path + i} id={`hasil-${i}`} role="option" style={{ "--i": i } as React.CSSProperties} aria-selected={i === at} onMouseMove={() => setAt(i)} onClick={() => go(e)}>
                <b>{e.title}</b>
                {e.title !== e.page && <span> · {e.page}</span>}
                <p>{around(e.text, query)}</p>
              </li>
            ))}
          </ul>
          {failed && <p className="search__note">{t.failed}</p>}
          {!failed && query && all && !found.length && <p className="search__note">{t.none}</p>}
          <button type="button" className="search__close" onClick={() => dialog.current?.close()}>{t.close}</button>
        </div>
      </dialog>
    </>
  );
}
