"use client";

import { usePathname } from "next/navigation";
import { langOf } from "@/lib/lang";

/** Bahasa halaman ini, dari alamatnya. */
export const useLang = () => langOf(usePathname());
