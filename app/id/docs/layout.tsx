import DocsMenu from "@/components/DocsMenu";
import { menu } from "@/lib/docs";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs">
      <DocsMenu groups={menu("id")} />
      {children}
    </div>
  );
}
