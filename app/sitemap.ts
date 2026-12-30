import type { MetadataRoute } from "next";
import { readDoc, slugs } from "@/lib/docs";
import { langs, to } from "@/lib/lang";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const page = (path: string) =>
  langs.map((l) => ({
    url: SITE_URL + to(l, path),
    alternates: { languages: Object.fromEntries(langs.map((o) => [o, SITE_URL + to(o, path)])) },
  }));

export default function sitemap(): MetadataRoute.Sitemap {
  return [...page("/"), ...slugs.flatMap((s) => page(readDoc("en", s).bare))];
}
