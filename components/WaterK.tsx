"use client";

import { useId } from "react";
import { K_PATHS, K_WAVE } from "@/lib/kMark";

// Permukaan air dalam satuan viewBox: kosong tepat di bawah kaki K, penuh di atas puncaknya.
const EMPTY = 346;
const FULL = 4;

/** Logo K sebagai wadah: level 0 sampai 100 adalah sisa kuota. */
export default function WaterK({ level, className = "" }: { level: number; className?: string }) {
  const id = useId();
  const y = EMPTY + (FULL - EMPTY) * (Math.min(100, Math.max(0, level)) / 100);
  return (
    <svg className={`water-k ${className}`} viewBox="0 0 282 352" aria-hidden="true">
      <defs>
        {(["back", "front"] as const).map((layer) => (
          <clipPath id={`${id}-${layer}`} key={layer}>
            <path
              className={`water-k__wave water-k__wave--${layer}`}
              style={{ translate: `0 ${layer === "back" ? y - 9 : y}px` }}
              d={K_WAVE}
            />
          </clipPath>
        ))}
      </defs>
      <g className="water-k__glass">{K_PATHS.map((d) => <path key={d} d={d} />)}</g>
      <g className="water-k__back" clipPath={`url(#${id}-back)`}>{K_PATHS.map((d) => <path key={d} d={d} />)}</g>
      <g clipPath={`url(#${id}-front)`}>{K_PATHS.map((d) => <path key={d} d={d} />)}</g>
    </svg>
  );
}
