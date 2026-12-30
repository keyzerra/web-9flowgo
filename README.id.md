<div align="center">

<img src="public/favicon.svg" width="88" height="88" alt="Logo 9FlowGo">

# Web 9FlowGo

Beranda dan panduan [9FlowGo](https://github.com/keyzerra/9FlowGo), gateway AI gratis dan open source untuk Claude Code, Codex, Cursor, dan tool coding lain.

[![Next.js 16](https://img.shields.io/badge/Next.js-16-1d3c3a?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-1d3c3a?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-1d3c3a?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
![Ekspor statis](https://img.shields.io/badge/hasil-statis-2f8f7a)
![Inggris dan Indonesia](https://img.shields.io/badge/bahasa-EN%20%C2%B7%20ID-2f8f7a)

[Menjalankan](#menjalankan) · [Mengubah isi](#mengubah-isi) · [Susunan proyek](#susunan-proyek) · [Menerbitkan](#menerbitkan) · [English](README.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/home-dark.webp">
  <img src=".github/images/home-light.webp" width="860" alt="Beranda: Hit the limit, keep coding, di depan dinding jendela dashboard yang bergerak">
</picture>

</div>

> Mencari programnya? Ada di [keyzerra/9FlowGo](https://github.com/keyzerra/9FlowGo).

## Isinya

- **Beranda.** Kegunaan 9FlowGo, 28 tool yang bisa disambungkan, dan cara memasangnya.
- **Panduan.** 21 halaman yang ditulis dalam Markdown, dengan pencarian lewat <kbd>Ctrl</kbd> <kbd>K</kbd>.
- **Dua bahasa.** Inggris di `/` dan Indonesia di `/id/`, dengan halaman yang sama di keduanya.
- **Terang dan gelap.** Mengikuti sistem, atau pilihan pengunjung.
- **Statis sepenuhnya.** Hasil build-nya hanya folder berisi berkas: tanpa server, database, atau pelacak.
- **Siap untuk mesin pencari.** Judul, deskripsi, data terstruktur, sitemap, dan `llms.txt` dibuat saat build.

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/docs-dark.webp">
  <img src=".github/images/docs-light.webp" width="860" alt="Halaman panduan, dengan menu di kiri dan gambar dashboard">
</picture>
</div>

## Menjalankan

Kamu perlu [Node.js](https://nodejs.org) 22 atau lebih baru.

```bash
git clone https://github.com/keyzerra/web-9flowgo.git
cd web-9flowgo
npm install
npm run dev
```

Buka <http://localhost:3200>.

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Server pengembangan di port 3200 |
| `npm run build` | Menulis web yang sudah jadi ke `out/` |
| `npm start` | Menyajikan `out/` untuk mencoba hasil build |
| `npm run icons` | Membuat ulang `lib/icons.ts` setelah menambah ikon |

## Mengubah isi

Setiap teks ada dalam bahasa Inggris dan Indonesia. Ubah keduanya.

**Halaman panduan** adalah satu berkas Markdown per bahasa dengan nama yang sama, misalnya `content/docs/en/combos.md` dan `content/docs/id/combos.md`. Berkasnya diawali judul dan deskripsi untuk mesin pencari; tanpa itu build berhenti:

```markdown
---
title: Pindah model AI otomatis dengan combo
description: Gabungkan beberapa model AI dalam satu nama. Saat satu model...
---

# Combo
```

- Jangan memakai titik dua di `title`. Panjangnya paling banyak sekitar 60 huruf, dan `description` antara 100 dan 160.
- Tulis tautan sebagai `/docs/nama/` di kedua bahasa. Bagian `/id` ditambahkan otomatis.
- Gambar cukup ditulis nama berkasnya, misalnya `combos.webp`, yang diambil dari `public/docs/en` atau `public/docs/id`.
- Untuk menambah halaman, masukkan juga namanya ke menu di `lib/docs.ts`.

**Beranda** menyimpan teksnya di bagian atas tiap komponen, di `TEXT`.

**Ikon** diambil dari [Material Symbols](https://fonts.google.com/icons). Tambahkan namanya ke `scripts/icons.mjs`, lalu jalankan `npm run icons`.

## Susunan proyek

| Letak | Isinya |
|---|---|
| `app/(en)`, `app/id` | Rute tiap bahasa |
| `app/globals.css` | Semua gaya dan warna |
| `app/motion.css` | Semua animasi |
| `components/` | Bagian-bagian halaman beserta teksnya |
| `content/docs/` | Panduan, satu folder per bahasa |
| `lib/site.ts` | Alamat web, perintah pasang, dan daftar tool |
| `lib/docs.ts` | Menu panduan dan pengolah Markdown |
| `lib/schema.ts` | Data terstruktur untuk mesin pencari |
| `public/` | Gambar dashboard, logo tool, dan pratinjau tautan |

## Menerbitkan

`npm run build` menulis semuanya ke `out/`, siap diunggah ke hosting statis mana pun. Web ini dibuat untuk akar sebuah domain, yaitu `9flowgo.keyzerra.com`. Untuk domain lain, ubah `SITE_URL` di `lib/site.ts`.

## Ikut membantu

Menemukan kesalahan atau halaman yang kurang jelas? [Buat issue](https://github.com/keyzerra/web-9flowgo/issues) atau kirim pull request. Masalah pada programnya dilaporkan di [issue 9FlowGo](https://github.com/keyzerra/9FlowGo/issues).

## Kredit

9FlowGo adalah penulisan ulang [9Router](https://github.com/decolua/9router) dalam Go. Ikonnya dari [Material Symbols](https://fonts.google.com/icons) dan [Simple Icons](https://simpleicons.org), dan hurufnya [Outfit](https://fonts.google.com/specimen/Outfit). Nama dan logo tool milik pembuatnya masing-masing.

<div align="center">
<br>

Dibuat dengan ❤️ oleh [Keyzerra](https://keyzerra.com)

</div>
