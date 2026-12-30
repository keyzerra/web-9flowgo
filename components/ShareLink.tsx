"use client";

import { useState } from "react";
import { to } from "@/lib/lang";
import Icon from "./Icon";
import { useLang } from "./useLang";

const TEXT = {
  en: { text: "Open this on your computer to install 9FlowGo", send: "Send to my computer", done: "Link copied" },
  id: { text: "Buka di komputer untuk memasang 9FlowGo", send: "Kirim ke komputerku", done: "Tautan tersalin" },
};

/** Di ponsel perintah pasang tidak berguna, jadi alamat web ini yang dikirim ke komputer. */
export default function ShareLink() {
  const lang = useLang();
  const t = TEXT[lang];
  const [done, setDone] = useState(false);
  async function share() {
    const data = { title: "9FlowGo", text: t.text, url: location.origin + to(lang, "/docs/install/") };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        setDone(true);
        setTimeout(() => setDone(false), 2000);
      }
    } catch {
      /* dibatalkan */
    }
  }
  return (
    <button type="button" className="btn btn--quiet only-phone" onClick={share}>
      <Icon name={done ? "check" : "devices"} />
      <span aria-live="polite">{done ? t.done : t.send}</span>
    </button>
  );
}
