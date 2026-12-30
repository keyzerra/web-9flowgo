---
title: Membuka 9FlowGo dari perangkat lain
description: Pakai 9FlowGo dari ponsel, laptop lain, atau server lewat Cloudflare Tunnel, Tailscale Funnel, jaringan rumah, atau reverse proxy.
---

# Akses dari perangkat lain

Secara bawaan, 9FlowGo hanya bisa dibuka dari komputernya sendiri. Kamu bisa membukanya untuk ponsel, laptop lain, atau server.

> **Ganti kata sandinya dulu** di **Pengaturan**. Kata sandi bawaan `123456` ditolak dari perangkat lain.

## Tunnel atau Tailscale

Cara termudah dari luar rumah. Buka **Titik Akhir & Kunci**, lalu tekan **Aktifkan** di salah satunya:

- **Tunnel** membuat alamat publik lewat Cloudflare, tanpa akun.
- **Tailscale** membuat alamat publik lewat Tailscale Funnel. Kamu perlu akun Tailscale.

Keduanya **publik**: siapa pun yang tahu alamatnya bisa membuka halaman login.

## Jaringan rumah atau kantor

Izinkan sambungan dari komputer lain di jaringan yang sama:

```bash
9flow-go --host 0.0.0.0
```

Lalu buka `http://alamat-ip-komputer:20128` dari perangkat lain. Firewall mungkin perlu mengizinkan port 20128.

## Server di internet

Jalankan dengan `9flow-go serve` atau [Docker](/docs/docker/), taruh reverse proxy dengan HTTPS di depannya, seperti Caddy atau nginx, lalu isi `PUBLIC_URL` dengan alamat yang dibuka orang.

Untuk tim, dashboard juga bisa memakai login OIDC atau SAML.
