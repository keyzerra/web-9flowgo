import type { Metadata, Viewport } from "next";
import { langs, to, type Lang } from "./lang";

// Alamat yang direncanakan; ganti di sini kalau webnya dipasang di tempat lain.
export const SITE_URL = "https://9flowgo.keyzerra.com";
export const REPO = "https://github.com/keyzerra/9FlowGo";

export const RELEASES = `${REPO}/releases/latest`;

export type System = "linux" | "windows" | "docker";

const RAW = "https://raw.githubusercontent.com/keyzerra/9FlowGo/main";

export const install: Record<System, { name: string; where: string; command: string }> = {
  linux: { name: "Linux", where: "Terminal", command: `curl -fsSL ${RAW}/install.sh | sh` },
  windows: { name: "Windows", where: "PowerShell", command: `irm ${RAW}/install.ps1 | iex` },
  docker: {
    name: "Docker",
    where: "Terminal",
    command:
      "docker run -d --name 9flow-go -p 127.0.0.1:20128:20128 -v 9flow-go-data:/app/data -e INITIAL_PASSWORD=change-this-password ghcr.io/keyzerra/9flowgo:latest",
  },
};

export const systems = Object.keys(install) as System[];

export type Tool = {
  /** Nama berkas di public/tool; kosong berarti tidak punya logo sendiri. */
  icon: string;
  name: string;
  /** Yang diisi tombol Terapkan (clitools), letaknya di Linux. */
  writes?: string;
  /** Untuk tool yang tidak memakai tombol Terapkan. */
  how?: Record<Lang, string>;
  /** Bisa dipasang dari dashboard (toolbox/catalog.go). */
  installs?: boolean;
};

const MITM = {
  en: "Works through MITM: its requests are rerouted on your computer. That may break its maker's terms, so know the risk first.",
  id: "Lewat MITM: permintaannya dibelokkan di komputermu. Bisa melanggar ketentuan mereka, jadi pahami risikonya dulu.",
};

export const tools: Tool[] = [
  { icon: "claude", name: "Claude Code", writes: "~/.claude/settings.json", installs: true },
  { icon: "codex", name: "Codex", writes: "~/.codex/config.toml", installs: true },
  { icon: "cursor", name: "Cursor", how: { en: "Needs Cursor Pro and a 9FlowGo address reachable from the internet. The dashboard walks you through it.", id: "Butuh Cursor Pro dan alamat 9FlowGo yang bisa dijangkau dari internet. Langkahnya dipandu di dashboard." } },
  { icon: "opencode", name: "OpenCode", writes: "~/.config/opencode/opencode.json", installs: true },
  { icon: "copilot", name: "GitHub Copilot", writes: "chatLanguageModels.json", installs: true },
  { icon: "cline", name: "Cline", writes: "~/.cline/data/", installs: true },
  { icon: "antigravity", name: "Antigravity", how: MITM },
  { icon: "kilocode", name: "Kilo Code", writes: "~/.config/kilo/kilo.json", installs: true },
  { icon: "roo", name: "Roo Code", how: { en: "Set up in Roo's own panel. Copy the address, key, and model from the dashboard.", id: "Diatur dari panel Roo sendiri. Alamat, key, dan modelnya tinggal disalin dari dashboard." } },
  { icon: "grok-cli", name: "Grok Build", writes: "~/.grok/config.toml", installs: true },
  { icon: "hermes", name: "Hermes Agent", writes: "~/.hermes/config.yaml", installs: true },
  { icon: "continue", name: "Continue", how: { en: "The dashboard writes the settings for you. Paste them into Continue's settings file.", id: "Dashboard membuatkan potongan pengaturannya. Tempel ke berkas pengaturan Continue." }, installs: true },
  { icon: "droid", name: "Factory Droid", writes: "~/.factory/settings.json", installs: true },
  { icon: "qwen", name: "Qwen Code", how: { en: "The dashboard writes the settings for you. Paste them into ~/.qwen/settings.json.", id: "Dashboard membuatkan isi pengaturannya. Tempel ke ~/.qwen/settings.json." }, installs: true },
  { icon: "claude", name: "Claude Cowork", writes: "Claude Desktop" },
  { icon: "openclaw", name: "OpenClaw", writes: "~/.openclaw/openclaw.json", installs: true },
  { icon: "devin-cli", name: "Devin CLI", how: { en: "The other way around: Devin becomes a provider, so your other tools can use its models through 9FlowGo.", id: "Kebalikannya: Devin menjadi provider, jadi modelnya bisa dipakai tool lain lewat 9FlowGo." }, installs: true },
  { icon: "crush", name: "Crush", writes: "~/.config/crush/crush.json", installs: true },
  { icon: "", name: "Odysseus", writes: "Odysseus", installs: true },
  { icon: "kiro", name: "Kiro", how: MITM },
  { icon: "forge", name: "ForgeCode", writes: "~/.forge/.forge.toml", installs: true },
  { icon: "deepseek-tui", name: "DeepSeek TUI", writes: "~/.deepseek/config.toml" },
  { icon: "opendesign", name: "OpenDesign", how: { en: "Runs inside Claude Code, Codex, or OpenCode, so it uses 9FlowGo without any setup of its own.", id: "Berjalan di dalam Claude Code, Codex, atau OpenCode, jadi ikut memakai 9FlowGo tanpa diatur lagi." } },
  { icon: "codewhale", name: "CodeWhale", writes: "~/.codewhale/config.toml", installs: true },
  { icon: "smelt", name: "Smelt", writes: "~/.config/smelt/init.lua", installs: true },
  { icon: "jcode", name: "jcode", writes: "~/.jcode/config.toml", installs: true },
  { icon: "pi", name: "Pi", writes: "~/.pi/agent/models.json", installs: true },
  { icon: "omp", name: "Oh My Pi", writes: "~/.omp/agent/models.yml", installs: true },
];

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8e6dc" },
    { media: "(prefers-color-scheme: dark)", color: "#1d3c3a" },
  ],
};

export const icons: Metadata["icons"] = { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }], apple: "/apple-touch-icon.png" };

export function pageMetadata(lang: Lang, title: string, description: string, path: string, type: "website" | "article" = "website"): Metadata {
  const alt = lang === "id" ? "9FlowGo: limit habis, ngoding jalan terus" : "9FlowGo: hit the limit, keep coding";
  const image = { url: `/og-${lang}.png`, width: 1200, height: 630, alt };
  const url = to(lang, path);
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    applicationName: "9FlowGo",
    alternates: { canonical: url, languages: { ...Object.fromEntries(langs.map((l) => [l, to(l, path)])), "x-default": path } },
    icons,
    openGraph: { title, description, url, siteName: "9FlowGo", images: [image], locale: lang === "id" ? "id_ID" : "en_US", type },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export const homeMetadata = (lang: Lang) =>
  lang === "id"
    ? pageMetadata(lang, "9FlowGo | Gateway AI untuk Claude Code, Codex, dan Cursor", "Gateway AI gratis dan open source di komputermu. Satu alamat untuk 90+ provider, dan akun cadangan mengambil alih saat limit Claude Code atau Codex habis.", "/")
    : pageMetadata(lang, "9FlowGo | AI gateway for Claude Code, Codex, and Cursor", "Free, open source AI gateway for your computer. One address for 90+ providers, and a backup account takes over when Claude Code or Codex hits its limit.", "/");
