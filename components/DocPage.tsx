import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readDoc, slugs } from "@/lib/docs";
import type { Lang } from "@/lib/lang";
import { docGraph } from "@/lib/schema";
import { REPO, pageMetadata } from "@/lib/site";
import CopyMarkdown from "./CopyMarkdown";
import DocsFx from "./DocsFx";
import Icon from "./Icon";
import JsonLd from "./JsonLd";

const TEXT = {
  en: { docs: "9FlowGo Docs", here: "On this page", more: "Other pages", before: "Previous", after: "Next", report: "Report a mistake", subject: "Docs" },
  id: { docs: "Panduan 9FlowGo", here: "Di halaman ini", more: "Halaman lain", before: "Sebelumnya", after: "Berikutnya", report: "Laporkan kesalahan", subject: "Panduan" },
};

export type DocProps = { params: Promise<{ slug?: string[] }> };

export const docParams = () => slugs.map((s) => ({ slug: s === "index" ? [] : [s] }));

async function find(lang: Lang, params: DocProps["params"]) {
  const slug = (await params).slug?.join("/") ?? "index";
  if (!slugs.includes(slug)) notFound();
  return readDoc(lang, slug);
}

export async function docMetadata(lang: Lang, params: DocProps["params"]): Promise<Metadata> {
  const d = await find(lang, params);
  return pageMetadata(lang, /9FlowGo/.test(d.seoTitle) ? d.seoTitle : `${d.seoTitle} | 9FlowGo`, d.description, d.bare, "article");
}

export default async function DocPage({ lang, params }: DocProps & { lang: Lang }) {
  const t = TEXT[lang];
  const d = await find(lang, params);
  const at = slugs.indexOf(d.slug);
  const [before, after] = [slugs[at - 1], slugs[at + 1]].map((s) => (s ? readDoc(lang, s) : null));
  return (
    <>
      <JsonLd data={docGraph(lang, d, t.docs)} />
      <main id="isi" className="doc">
        {d.headings.length > 1 && (
          <details className="doc__jump">
            <summary>{t.here}</summary>
            <ul>{d.headings.filter((h) => h.depth === 2).map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ul>
          </details>
        )}
        <article key={d.path} className="prose" dangerouslySetInnerHTML={{ __html: d.html }} />
        <nav className="doc__next" aria-label={t.more}>
          {before && <Link href={before.path}><span><Icon name="arrow_back" />{t.before}</span>{before.title}</Link>}
          {after && <Link href={after.path} className="doc__after"><span>{t.after}<Icon name="arrow_forward" /></span>{after.title}</Link>}
        </nav>
      </main>
      <aside className="toc" aria-label={t.here}>
        <p>{t.here}</p>
        <ul>
          {d.headings.map((h) => (
            <li key={h.id} data-depth={h.depth}><a href={`#${h.id}`}>{h.text}</a></li>
          ))}
        </ul>
        <div className="toc__more">
          <CopyMarkdown source={d.source.replace(/<i data-icon="\w+"><\/i>/g, "")} />
          <a href={`${REPO}/issues/new?title=${encodeURIComponent(`${t.subject}: ${d.title}`)}`}><Icon name="bug_report" />{t.report}</a>
        </div>
      </aside>
      <DocsFx key={d.slug} />
    </>
  );
}
