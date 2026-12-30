---
title: Menyalakan 9FlowGo dan membuka dashboard
description: Nyalakan 9FlowGo dari terminal, buka dashboard, masuk dengan kata sandi pertama, lalu ganti sebelum menyambungkan akun AI-mu.
---

# Langkah pertama

Setelah terpasang, nyalakan 9FlowGo, buka dashboard, lalu ganti kata sandinya.

## Menyalakan

Buka terminal baru, lalu ketik:

```bash
9flow-go
```

Menu akan muncul. Pindah dengan tombol panah, lalu tekan Enter.

| Pilihan | Fungsinya |
|---|---|
| Open the dashboard | Membuka dashboard di browser |
| Terminal menu | Mengatur semuanya tanpa browser |
| Coding tools | Memasang, memperbarui, atau menghapus tool coding |
| Hide to the system tray | 9FlowGo tetap berjalan setelah terminal ditutup |
| Exit | Menghentikan 9FlowGo |

> Menutup terminal ikut menghentikan 9FlowGo. Pilih **Hide to the system tray** kalau ingin ia tetap berjalan.

## Masuk ke dashboard

Pilih **Open the dashboard**, atau buka alamat ini:

```
http://127.0.0.1:20128
```

Kata sandi pertamanya `123456`, dan hanya diterima dari komputer yang sama.

## Mengganti kata sandi

Buka **Pengaturan**, cari bagian **Keamanan**, lalu isi kata sandi baru. Lakukan ini sebelum membuka 9FlowGo untuk perangkat lain.

Lupa kata sandinya? Jalankan perintah ini di komputer tempat 9FlowGo berjalan, lalu masuk dengan kata sandi pertama:

```bash
9flow-go reset-password
```

## Berikutnya

Sekarang [sambungkan akun AI-mu](/docs/providers/).
