---
title: Pindah dari 9Router ke 9FlowGo
description: Bawa akun, combo, key, dan riwayat pemakaian dari 9Router ke 9FlowGo, penulisan ulangnya dalam Go, dengan satu perintah atau berkas cadangan.
---

# Pindah dari 9Router

9FlowGo adalah penulisan ulang [9Router](https://github.com/decolua/9router) dalam Go. Dashboardnya terasa sama, dan datamu bisa dibawa.

## Membawa data

Hentikan 9FlowGo dulu, lalu jalankan:

```bash
9flow-go import-9router
```

Yang disalin: akun, combo, key, dan riwayat pemakaian. Data 9Router tetap utuh.

Kalau datanya ada di tempat lain, sebutkan berkasnya:

```bash
9flow-go import-9router --from /folder/data.sqlite
```

## Lewat berkas cadangan

Berkas cadangan bisa dipulihkan di kedua aplikasi. Unduh dari 9Router, lalu buka **Pengaturan** di 9FlowGo dan pilih **Impor Cadangan**.

## Tool coding yang sudah diatur

Pengaturan yang dibuat 9Router tetap dikenali. Buka tool-nya di **Alat CLI** lalu tekan **Terapkan** sekali supaya memakai nama yang baru.

> Keduanya memakai port 20128. Hentikan 9Router dulu, atau jalankan 9FlowGo di [port lain](/docs/commands/#memakai-port-lain).

## Apa yang berbeda

- 9FlowGo tidak membutuhkan Node.js.
- Memakai lebih sedikit memori dan sanggup melayani lebih banyak permintaan sekaligus. Angka dan cara mengukurnya ada di [halaman benchmark](https://github.com/keyzerra/9FlowGo/blob/main/docs/benchmark.md).
- 9Router lebih lama ada, komunitasnya jauh lebih besar, dan sudah berjalan di Mac.
