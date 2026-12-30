import Link from "next/link";
import { to, type Lang } from "@/lib/lang";
import { REPO } from "@/lib/site";
import Icon from "./Icon";
import ShareLink from "./ShareLink";

const TEXT = {
  en: { title: "Ready to code without stopping?", text: "Free, open source, and installed with one command.", install: "Install 9FlowGo", docs: "Docs", license: "MIT License", support: "Support on Saweria" },
  id: { title: "Siap ngoding tanpa berhenti?", text: "Gratis, open source, dan terpasang dalam satu perintah.", install: "Pasang 9FlowGo", docs: "Panduan", license: "Lisensi MIT", support: "Dukung di Saweria" },
};
const ROUTER = <a href="https://github.com/decolua/9router">9Router</a>;

export default function Closing({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <div className="closing">
      <section className="wrap closing__body" data-reveal="stagger">
        <h2>{t.title}</h2>
        <p>{t.text}</p>
        <div className="actions">
          <Link className="btn" href={to(lang, "/docs/install/")}><Icon name="download" />{t.install}</Link>
          <ShareLink />
        </div>
      </section>
      <footer className="wrap site-footer" data-reveal="stagger">
        <ul>
          <li><a href={REPO}>GitHub</a></li>
          <li><Link href={to(lang, "/docs/")}>{t.docs}</Link></li>
          <li><a href={`${REPO}/blob/main/LICENSE`}>{t.license}</a></li>
          <li><a href="https://saweria.co/keyzerra">{t.support}</a></li>
          <li><a href="https://keyzerra.com">Keyzerra</a></li>
        </ul>
        <p>{lang === "id" ? <>Penulisan ulang {ROUTER} dalam Go.</> : <>A rewrite of {ROUTER} in Go.</>}</p>
      </footer>
    </div>
  );
}
