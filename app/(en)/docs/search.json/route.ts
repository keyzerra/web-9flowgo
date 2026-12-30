import { searchIndex } from "@/lib/docs";

export const dynamic = "force-static";

// Indeks pencarian: satu entri per bagian, diambil saat kotak cari pertama dibuka.
export function GET() {
  return Response.json(searchIndex("en"));
}
