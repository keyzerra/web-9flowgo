---
title: Tanya jawab harga, limit, privasi, dan OpenRouter
description: Apakah 9FlowGo gratis? Apa yang terjadi saat limit habis? Apakah datanya aman? Apa bedanya dengan OpenRouter? Jawaban singkatnya di sini.
---

# Tanya jawab

Pertanyaan yang paling sering muncul tentang harga, keamanan, dan cara kerja 9FlowGo.

## Apakah gratis?

9FlowGo gratis dan kodenya terbuka dengan lisensi MIT. Yang bisa berbayar adalah modelnya, sesuai harga tiap provider. Beberapa punya tingkat gratis dengan batas yang mereka tentukan, seperti Gemini, OpenRouter, NVIDIA NIM, dan Cloudflare.

## Apa yang terjadi saat limit habis?

9FlowGo mencoba akun berikutnya di provider yang sama. Kalau kamu memakai [combo](/docs/combos/), ia lalu pindah ke model berikutnya, termasuk dari provider lain. Kalau semuanya habis, permintaanmu gagal sampai salah satu kuotanya kembali.

## Apakah datanya aman?

Akun, key, dan riwayatmu tersimpan di komputermu, dan 9FlowGo hanya menerima sambungan dari komputer itu sendiri kecuali kamu membukanya. Dua hal yang perlu diingat:

- Isi permintaan tetap dikirim ke provider yang dipilih, dan kebijakan privasi mereka yang berlaku.
- Database dan berkas cadangan menyimpan kredensial sebagai teks biasa. Jangan membagikannya.

## Apakah 9FlowGo mengirim data ke pembuatnya?

Tidak. 9FlowGo hanya menanyakan nomor versi terbaru ke GitHub, paling sering sekali per jam selama dipakai. Ini bisa dimatikan dengan `UPDATE_CHECK_URL=off`.

## Apa bedanya dengan OpenRouter?

OpenRouter adalah layanan online dengan tagihannya sendiri. 9FlowGo berjalan di komputermu dan memakai akun yang sudah kamu punya. OpenRouter bisa menjadi salah satu akunnya.

## Bisa dipakai satu tim?

Bisa. Jalankan di server, beri tiap orang [key dengan batasnya sendiri](/docs/api-keys/), dan lindungi dashboardnya dengan kata sandi yang kuat.

## Apakah berafiliasi dengan Anthropic, OpenAI, atau 9Router?

Tidak. Nama dan logo mereka milik pemiliknya masing-masing. 9FlowGo berawal dari kode 9Router yang juga berlisensi MIT.
