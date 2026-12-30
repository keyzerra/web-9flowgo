"use client";

import { useEffect, useRef, useState } from "react";
import { install, systems, type System } from "@/lib/site";
import Icon from "./Icon";
import { useLang } from "./useLang";

const TEXT = {
  en: { system: "Operating system", copy: "Copy", copied: "Copied", mac: "On a Mac? A ready-made build is on its way. For now you can use Docker." },
  id: { system: "Sistem operasi", copy: "Salin", copied: "Tersalin", mac: "Pakai Mac? Program siap pakainya menyusul. Sementara ini bisa lewat Docker." },
};

function detect(): System {
  return /Windows/i.test(navigator.userAgent) ? "windows" : "linux";
}

/** Perintah pasang untuk sistem pengunjung, dengan tombol salin. */
export default function InstallCommand({ children }: { children?: React.ReactNode }) {
  const t = TEXT[useLang()];
  const [system, setSystem] = useState<System>("linux");
  const [copied, setCopied] = useState(false);
  const [mac, setMac] = useState(false);
  const code = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setSystem(detect());
    setMac(/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints < 2);
    return () => clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(install[system].command);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // tanpa izin papan klip: blok teksnya supaya bisa disalin sendiri
      if (code.current) getSelection()?.selectAllChildren(code.current);
    }
  }

  function arrows(e: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = systems[(systems.indexOf(system) + step + systems.length) % systems.length];
    setSystem(next);
    document.getElementById(`tab-${next}`)?.focus();
  }

  return (
    <div className="install">
      <div className="install__tabs" role="tablist" aria-label={t.system} onKeyDown={arrows}>
        {systems.map((s) => (
          <button
            key={s}
            id={`tab-${s}`}
            type="button"
            role="tab"
            aria-selected={s === system}
            aria-controls="perintah-pasang"
            tabIndex={s === system ? 0 : -1}
            onClick={() => setSystem(s)}
          >
            <Icon name={s} />
            {install[s].name}
          </button>
        ))}
        <span className="install__where">{install[system].where}</span>
      </div>
      <div className="install__line" id="perintah-pasang" role="tabpanel" aria-labelledby={`tab-${system}`}>
        <code key={system} ref={code}>{install[system].command}</code>
        <button type="button" className="install__copy" onClick={copy}>
          <Icon key={String(copied)} name={copied ? "check" : "content_copy"} />
          <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
      </div>
      {mac && (
        <p className="install__note">{t.mac}</p>
      )}
      {children}
    </div>
  );
}
