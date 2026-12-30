import Link from "next/link";
import { to, type Lang } from "@/lib/lang";
import { REPO } from "@/lib/site";
import Icon from "./Icon";
import LangSwitch from "./LangSwitch";
import ThemeToggle from "./ThemeToggle";
import WaterK from "./WaterK";

const TEXT = {
  en: { home: "9FlowGo, home", menu: "Main menu", how: "How it works", docs: "Docs" },
  id: { home: "9FlowGo, ke beranda", menu: "Menu utama", how: "Cara kerja", docs: "Panduan" },
};

export default function Header({ lang, lost }: { lang: Lang; lost?: boolean }) {
  const t = TEXT[lang];
  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link className="brand" href={to(lang, "/")} aria-label={t.home}>
          <WaterK level={45} className="brand__mark" />
          <span>9FlowGo</span>
        </Link>
        <nav className="site-nav" aria-label={t.menu}>
          <Link className="site-nav__wide" href={to(lang, "/#how-it-works")}>{t.how}</Link>
          <a className="site-nav__wide" href={REPO}>GitHub</a>
          {/* halaman 404 tidak punya pasangan, dan isinya sudah dua bahasa */}
          {!lost && <LangSwitch />}
          <ThemeToggle />
          <Link className="btn btn--small" href={to(lang, "/docs/")}><Icon name="menu_book" />{t.docs}</Link>
        </nav>
      </div>
    </header>
  );
}
