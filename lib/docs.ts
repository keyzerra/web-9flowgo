import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked } from "marked";
import { to, type Lang } from "./lang";
import { icons, type IconName } from "./icons";

// Urutan di menu. Nama berkasnya content/docs/<bahasa>/<slug>.md; judulnya baris "# " pertama.
const GROUPS: [Record<Lang, string>, string[]][] = [
  [{ en: "", id: "" }, ["index"]],
  [{ en: "Get started", id: "Mulai" }, ["install", "first-steps", "from-9router", "faq"]],
  [{ en: "Accounts and models", id: "Akun dan model" }, ["providers", "combos", "api-keys"]],
  [{ en: "Coding tools", id: "Tool coding" }, ["claude-code", "codex", "other-tools", "install-tools", "odysseus"]],
  [{ en: "Track and save", id: "Pantau dan hemat" }, ["usage-and-quota", "token-saver"]],
  [{ en: "Running it", id: "Menjalankan" }, ["commands", "docker", "remote-access", "backup-and-updates", "api", "troubleshooting"]],
];

// Ikon di menu; yang diawali "/" adalah logo tool.
const PAGE_ICON: Record<string, IconName | `/${string}`> = {
  index: "menu_book",
  install: "download",
  "first-steps": "flag",
  "from-9router": "sync_alt",
  faq: "help",
  providers: "dns",
  combos: "layers",
  "api-keys": "key",
  "claude-code": "/tool/claude.webp",
  codex: "/tool/codex.webp",
  "other-tools": "apps",
  "install-tools": "package_2",
  odysseus: "sailing",
  "usage-and-quota": "data_usage",
  "token-saver": "savings",
  commands: "terminal",
  docker: "docker",
  "remote-access": "public",
  "backup-and-updates": "database",
  api: "api",
  troubleshooting: "troubleshoot",
};

// Nama menu dashboard yang ditebalkan mendapat ikon yang sama seperti di dashboard.
const MENU_ICON: Record<Lang, Record<string, IconName>> = {
  en: {
    "Endpoint & Key": "api",
    Providers: "dns",
    "Combo & Vision Adapter": "layers",
    "Token Saver": "savings",
    Usage: "bar_chart",
    "Quota Tracker": "data_usage",
    "Console Log": "terminal",
    "CLI Tools": "terminal",
    Settings: "settings",
  },
  id: {
    "Titik Akhir & Kunci": "api",
    Penyedia: "dns",
    "Combo & Vision Adapter": "layers",
    "Penghemat Token": "savings",
    Penggunaan: "bar_chart",
    "Pelacak Kuota": "data_usage",
    "Log Konsol": "terminal",
    "Alat CLI": "terminal",
    Pengaturan: "settings",
  },
};
const COPY = { en: ["Copy", "Copied"], id: ["Salin", "Tersalin"] };

const svg = (name: IconName) => {
  if (!icons[name]) throw new Error(`Ikon "${name}" belum ada di scripts/icons.mjs`);
  return `<svg class="icon" viewBox="${icons[name][0]}" fill="currentColor" aria-hidden="true"><path d="${icons[name][1]}"/></svg>`;
};

export type Heading = { id: string; text: string; depth: number };
export type Doc = {
  slug: string;
  path: string;
  /** Alamat tanpa awalan bahasa. */
  bare: string;
  title: string;
  seoTitle: string;
  description: string;
  html: string;
  source: string;
  headings: Heading[];
  sections: { id: string; title: string; text: string }[];
};

export const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>|&[a-z]+;/g, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const plain = (s: string) =>
  s
    .replace(/```\w*\n/g, "").replace(/```/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^(?:- |\d+\. )/gm, "")
    .replace(/^\|[-| ]+\|$/gm, "")
    .replace(/[*_`>#|]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const cache = new Map<string, Doc>();

export function readDoc(lang: Lang, slug: string): Doc {
  const key = `${lang}/${slug}`;
  const known = cache.get(key);
  if (known && process.env.NODE_ENV === "production") return known;
  // kepala berkasnya: judul dan deskripsi untuk mesin pencari
  const [, seoTitle, description, source] =
    readFileSync(join(process.cwd(), "content/docs", `${key}.md`), "utf8").match(/^---\ntitle: (.+)\ndescription: (.+)\n---\n+([^]+)$/) ?? [];
  if (!source) throw new Error(`content/docs/${key}.md harus diawali title dan description`);
  let images = 0;
  const headings: Heading[] = [];
  const md = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const inner = this.parser.parseInline(tokens);
        if (depth === 1) return `<h1>${inner}</h1>`;
        const id = slugify(text);
        headings.push({ id, text: plain(text), depth });
        return `<h${depth} id="${id}"><a href="#${id}">${inner}</a></h${depth}>`;
      },
      strong({ tokens, text }) {
        const icon = MENU_ICON[lang][text];
        const inner = this.parser.parseInline(tokens);
        return icon ? `<strong class="menu-name">${svg(icon)}${inner}</strong>` : `<strong>${inner}</strong>`;
      },
      blockquote({ tokens }) {
        return `<blockquote>${svg("info")}<div>${this.parser.parse(tokens)}</div></blockquote>`;
      },
      code({ text }) {
        return `<div class="code"><pre tabindex="0"><code>${escape(text)}</code></pre><button type="button" data-copy="${COPY[lang][1]}">${svg("content_copy")}${svg("check")}<span>${COPY[lang][0]}</span></button></div>`;
      },
      table(token) {
        const row = (cells: typeof token.header, tag: string) =>
          `<tr>${cells.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join("")}</tr>`;
        return `<div class="table"><table><thead>${row(token.header, "th")}</thead><tbody>${token.rows.map((r) => row(r, "td")).join("")}</tbody></table></div>`;
      },
      // tautan antarhalaman ditulis /docs/... di kedua bahasa
      link({ href, tokens }) {
        return `<a href="${href.startsWith("/docs/") ? to(lang, href) : href}">${this.parser.parseInline(tokens)}</a>`;
      },
      image({ href, text }) {
        return `<img src="/docs/${lang}/${href}" alt="${escape(text)}" width="1440" height="810"${images++ ? ' loading="lazy"' : ""} />`;
      },
    },
  });
  // <i data-icon="nama"></i> di Markdown menjadi ikon
  const html = md.parse(source, { async: false }).replace(/<i data-icon="(\w+)"><\/i>/g, (_, n) => svg(n as IconName));
  const title = source.match(/^# (.+)$/m)?.[1] ?? slug;
  const sections = source.split(/^(?=#{1,3} )/m).filter(Boolean).map((part, i) => {
    const [first, ...rest] = part.split("\n");
    const name = plain(first);
    return { id: i === 0 ? "" : slugify(first.replace(/^#+ /, "")), title: name, text: plain(rest.join("\n")) };
  });
  const bare = slug === "index" ? "/docs/" : `/docs/${slug}/`;
  const doc: Doc = {
    slug, title, seoTitle, description, html, source, headings, sections,
    bare, path: to(lang, bare),
  };
  cache.set(key, doc);
  return doc;
}

export const slugs = GROUPS.flatMap(([, list]) => list);
export const menu = (lang: Lang) =>
  GROUPS.map(([name, list]) => ({
    name: name[lang],
    items: list.map((s) => ({ title: readDoc(lang, s).title, path: readDoc(lang, s).path, icon: PAGE_ICON[s] })),
  }));
export const searchIndex = (lang: Lang) =>
  slugs.flatMap((s) => {
    const d = readDoc(lang, s);
    return d.sections.map((x) => ({ page: d.title, title: x.title, path: d.path + (x.id && `#${x.id}`), text: x.text }));
  });
