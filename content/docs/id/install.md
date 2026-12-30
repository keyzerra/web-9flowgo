---
title: Cara memasang 9FlowGo di Linux, Windows, dan Docker
description: Pasang 9FlowGo dengan satu perintah di Linux atau Windows, jalankan di Docker, atau bangun dari kode sumber. Tidak perlu hak administrator.
---

# Memasang 9FlowGo

Satu perintah sudah cukup. Tidak perlu hak administrator, dan tidak ada yang harus disiapkan dulu.

## <i data-icon="linux"></i>Linux

Buka Terminal, lalu jalankan:

```bash
curl -fsSL https://raw.githubusercontent.com/keyzerra/9FlowGo/main/install.sh | sh
```

## <i data-icon="windows"></i>Windows

Buka PowerShell, lalu jalankan:

```powershell
irm https://raw.githubusercontent.com/keyzerra/9FlowGo/main/install.ps1 | iex
```

> **Windows menampilkan peringatan?** Program 9FlowGo belum ditandatangani secara digital, jadi Windows bisa bertanya dulu. Kode dan semua file rilisnya terbuka di [GitHub](https://github.com/keyzerra/9FlowGo/releases/latest).

Di Linux dan Windows, skripnya memilih file yang cocok, memastikan unduhannya utuh, lalu membuat `9flow-go` bisa dipanggil di setiap terminal **baru**.

## <i data-icon="docker"></i>Docker

Cocok untuk server. Ada beberapa perbedaan, jadi baca [halaman Docker](/docs/docker/).

## <i data-icon="laptop_mac"></i>Mac

Program siap pakainya belum ada, dan menyusul setelah dicoba di Mac. Sementara ini, pakai [Docker](/docs/docker/) atau bangun dari kode sumber.

## Dari kode sumber

Kamu perlu [Go](https://go.dev/dl/) 1.27 atau lebih baru, [Node.js](https://nodejs.org/) 22 atau lebih baru, dan `make`:

```bash
git clone https://github.com/keyzerra/9FlowGo.git
cd 9FlowGo
make build
./9flow-go
```

## Menghapus

```bash
9flow-go uninstall
```

Perintah ini menghentikan 9FlowGo, mengembalikan pengaturan tool coding-mu, lalu menghapus programnya. Semuanya ditanyakan dulu, termasuk apakah akun, key, dan riwayatmu ikut dihapus.
