export type Lang = "en" | "id";
export const langs: Lang[] = ["en", "id"];

/** Inggris ada di akar web, Indonesia di bawah /id; sisa alamatnya sama persis. */
export const to = (lang: Lang, path: string) => (lang === "id" ? `/id${path}` : path);
export const langOf = (path: string): Lang => (/^\/id(\/|$)/.test(path) ? "id" : "en");
export const bare = (path: string) => (langOf(path) === "id" ? path.slice(3) || "/" : path);
