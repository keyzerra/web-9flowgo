"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { IconName } from "@/lib/icons";
import DocsSearch from "./DocsSearch";
import Icon from "./Icon";
import { useLang } from "./useLang";

type Group = { name: string; items: { title: string; path: string; icon: string }[] };

export default function DocsMenu({ groups }: { groups: Group[] }) {
  const path = usePathname();
  const id = useLang() === "id";
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const here = path.endsWith("/") ? path : `${path}/`;

  useEffect(() => {
    setOpen(false);
    // halaman yang dibuka terlihat di menu yang panjang, tanpa menggulir halamannya
    const now = nav.current?.querySelector<HTMLElement>("[aria-current]");
    if (now && nav.current) nav.current.scrollTop = now.offsetTop - nav.current.clientHeight / 2;
  }, [path]);

  return (
    <div className="docs-menu" data-open={open}>
      <div className="docs-menu__bar">
        <button type="button" className="docs-menu__toggle" aria-expanded={open} aria-controls="menu-docs" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
          {open ? (id ? "Tutup menu" : "Close menu") : id ? "Menu panduan" : "Docs menu"}
        </button>
        <DocsSearch />
      </div>
      <nav id="menu-docs" ref={nav} aria-label={id ? "Panduan" : "Docs"}>
        {groups.map((g) => (
          <div key={g.name || "awal"}>
            {g.name && <p>{g.name}</p>}
            <ul>
              {g.items.map((i) => (
                <li key={i.path}>
                  <Link href={i.path} aria-current={i.path === here ? "page" : undefined}>
                    {i.icon.startsWith("/") ? <img className="icon" src={i.icon} alt="" width={20} height={20} /> : <Icon name={i.icon as IconName} />}
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
}
