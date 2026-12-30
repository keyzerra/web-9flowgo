# Web promosi 9FlowGo

Halaman statis (Next.js) untuk memperkenalkan [9FlowGo](https://github.com/keyzerra/9FlowGo). Gayanya satu keluarga dengan keyzerra.com; air di halaman ini berarti sisa kuota.

```bash
npm install
npm run dev      # http://localhost:3200
npm run build    # hasilnya di out/, siap diunggah ke hosting statis mana pun
```

- Alamat web, perintah pasang, dan daftar tool: `lib/site.ts`
- Dua bahasa dengan alamat yang sama: Inggris di `/` (bawaan), Indonesia di `/id/`. Rutenya di `app/(en)` dan `app/id`, isinya di `components/`; tiap komponen menyimpan teks kedua bahasanya sendiri di `TEXT`. Bantuannya di `lib/lang.ts`
- Beranda: `components/Home.tsx`.
- Panduan: satu berkas Markdown per halaman di `content/docs/en/` dan `content/docs/id/` (nama berkasnya sama; ubah keduanya sekaligus); urutan menunya di `lib/docs.ts`
- Foto dashboard per bahasa: `public/docs/{en,id}` dan `public/layar/{en,id}`. Gambar pratinjau tautan: `public/og-{en,id}.png`
- Perbandingan kuota: `components/QuotaBars.tsx`. Logo K berisi air: `components/WaterK.tsx`
- Ikon: daftar namanya di `scripts/icons.mjs`, lalu `npm run icons`
- SEO: alamat webnya `SITE_URL` di `lib/site.ts`. Judul dan deskripsi tiap panduan ada di kepala berkas Markdown-nya (`title` tanpa titik dua, `description`; wajib, sekitar 60 dan 100 sampai 160 huruf). Data terstruktur di `lib/schema.ts`; `sitemap.xml`, `robots.txt`, dan `llms.txt` dibuat otomatis
