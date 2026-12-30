---
title: Mengatasi masalah 9FlowGo 401, 429, dan port 20128
description: Perbaiki masalah umum 9FlowGo: perintah tidak ditemukan, port 20128 terpakai, kata sandi ditolak, kesalahan 401 dan 429, serta tool yang tidak tersambung.
---

# Mengatasi masalah

Cari gejalanya di bawah ini. Sebagian besar masalah ada di port, key, atau login akun yang sudah kedaluwarsa.

## Perintah 9flow-go tidak ditemukan

Tutup terminalnya, lalu buka yang baru. Pemasang menambahkan perintahnya untuk terminal yang dibuka setelah pemasangan.

## Port 20128 sudah dipakai

Program lain memakai port itu, sering kali 9Router. Hentikan program itu, atau pakai [port lain](/docs/commands/#memakai-port-lain).

## Kata sandi 123456 ditolak

Kata sandi bawaan hanya diterima dari komputer yang sama. Di Docker, pakai `INITIAL_PASSWORD` yang kamu isi. Kalau sudah pernah diganti dan lupa, jalankan `9flow-go reset-password`.

## Tool tidak memakai 9FlowGo

1. Pastikan 9FlowGo sedang berjalan.
2. Buka tool-nya di **Alat CLI**, lalu tekan **Terapkan** lagi.
3. Tutup tool itu dan jalankan lagi di terminal baru.

Kalau kamu pernah mengganti port, alamat di tool masih yang lama sampai **Terapkan** ditekan.

## Kesalahan 401

- **Dari 9FlowGo**: key di tool-nya salah, mati, atau sudah lewat masa berlakunya. Pilih key yang benar, lalu tekan **Terapkan**.
- **Dari provider**: login akunnya kedaluwarsa. Sambungkan ulang di **Penyedia**.

## Kesalahan 429

Akunnya kena limit. 9FlowGo mencoba akun lain kalau ada. Tambahkan akun kedua atau buat [combo](/docs/combos/) dengan cadangan, dan lihat waktu kuotanya kembali di **Pelacak Kuota**.

## Masih belum bisa

Buka **Log Konsol** di dashboard untuk melihat pesan kesalahannya, lalu [buat laporan di GitHub](https://github.com/keyzerra/9FlowGo/issues). Sebutkan sistem operasi, versi 9FlowGo, dan pesan yang muncul. Hapus dulu key atau alamat email yang ikut terbawa.
