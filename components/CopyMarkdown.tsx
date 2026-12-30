"use client";

import { useState } from "react";
import Icon from "./Icon";
import { useLang } from "./useLang";

export default function CopyMarkdown({ source }: { source: string }) {
  const id = useLang() === "id";
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      /* papan klip tidak diizinkan */
    }
  }
  return (
    <button type="button" onClick={copy}>
      <Icon name={done ? "check" : "content_copy"} />
      <span aria-live="polite">{done ? (id ? "Tersalin" : "Copied") : id ? "Salin sebagai Markdown" : "Copy as Markdown"}</span>
    </button>
  );
}
