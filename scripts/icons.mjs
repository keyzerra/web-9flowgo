// Menulis lib/icons.ts. Tambah nama di sini, lalu: npm run icons
// Ikon umum: Material Symbols Rounded (Apache-2.0), keluarga yang sama dengan dashboard.
// Logo Linux, Docker, dan GitHub: Simple Icons (CC0).
import { readFileSync, writeFileSync } from "node:fs";

const names = `menu_book download flag sync_alt help dns layers key terminal package_2 data_usage savings code public
database api troubleshoot content_copy check arrow_back arrow_forward keyboard_arrow_down menu close search send
restart_alt water_drop favorite license bar_chart settings info person apps power_settings_new login upgrade delete
devices pause play_arrow check_circle error laptop_mac play_circle bug_report sailing person_add`.split(/\s+/);
const brands = ["github", "linux", "docker"];
const path = (svg) => [...svg.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]).join("");
const read = (f) => readFileSync(new URL(`../node_modules/${f}`, import.meta.url), "utf8");

const lines = [
  ...names.map((n) => [n, "0 -960 960 960", path(read(`@material-symbols/svg-400/rounded/${n}.svg`))]),
  ...brands.map((n) => [n, "0 0 24 24", path(read(`simple-icons/icons/${n}.svg`))]),
  ["windows", "0 0 24 24", "M2 2h9.4v9.4H2zM12.6 2H22v9.4h-9.4zM2 12.6h9.4V22H2zM12.6 12.6H22V22h-9.4z"],
].map(([n, box, d]) => `  ${n}: ["${box}", "${d}"],`);

writeFileSync(
  new URL("../lib/icons.ts", import.meta.url),
  `// Dibuat oleh scripts/icons.mjs; jangan disunting langsung.\nexport const icons = {\n${lines.join("\n")}\n} as const;\n\nexport type IconName = keyof typeof icons;\n`,
);
