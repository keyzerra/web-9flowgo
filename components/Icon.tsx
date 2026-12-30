import { icons, type IconName } from "@/lib/icons";

/** Hiasan di samping teks; teksnya yang dibaca pembaca layar. */
export default function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const [box, d] = icons[name];
  return (
    <svg className={`icon ${className}`} viewBox={box} fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
