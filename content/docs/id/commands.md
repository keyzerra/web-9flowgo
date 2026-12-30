---
title: Perintah terminal dan pengaturan 9FlowGo
description: Semua perintah 9flow-go untuk menyalakan, melayani, dan memulihkan 9FlowGo, cara mengganti port, serta variabel lingkungan yang bisa diatur.
---

# Perintah terminal

Hampir semuanya bisa dilakukan dari dashboard. Perintah ini berguna untuk server, skrip, dan memulihkan akses.

## Daftar perintah

| Perintah | Kegunaan |
|---|---|
| `9flow-go` | Menyalakan 9FlowGo dan menampilkan menu |
| `9flow-go serve` | Menjalankan tanpa menu, untuk server |
| `9flow-go tray` | Menjalankan dengan ikon di system tray |
| `9flow-go menu` | Mengatur 9FlowGo yang sedang berjalan |
| `9flow-go tools` | Memasang, memperbarui, atau menghapus tool coding |
| `9flow-go connect <alamat>` | Mengarahkan tool di komputer ini ke server 9FlowGo |
| `9flow-go show` | Melihat pengaturan 9FlowGo di tiap tool |
| `9flow-go autostart enable` | Menyalakan otomatis saat login |
| `9flow-go reset-password` | Kembali ke kata sandi pertama |
| `9flow-go import-9router` | Membawa data dari 9Router |
| `9flow-go uninstall` | Menghapus 9FlowGo |

Tambahkan `--help` untuk penjelasan lengkap.

## Memakai port lain

```bash
9flow-go --port 20200
```

Setelah mengganti port, buka tiap tool di **Alat CLI** dan tekan **Terapkan** lagi supaya alamatnya ikut berubah.

## Pengaturan lewat variabel

| Variabel | Bawaan | Kegunaan |
|---|---|---|
| `PORT` | `20128` | Port yang dipakai |
| `HOSTNAME` | `127.0.0.1` | Alamat yang menerima sambungan |
| `DATA_DIR` | `~/.9flow-go` | Tempat menyimpan data |
| `INITIAL_PASSWORD` | `123456` | Kata sandi sampai kamu menggantinya |
| `LOG_LEVEL` | `info` | `debug` mencatat setiap permintaan |
| `UPDATE_CHECK_URL` | rilis GitHub | `off` mematikan pengecekan versi baru |

Daftar lengkapnya ada di [referensi teknis](https://github.com/keyzerra/9FlowGo/blob/main/docs/referensi.md).
