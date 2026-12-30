---
title: Memasang tool coding AI tanpa Node.js
description: Pasang, perbarui, dan hapus 19 tool coding AI seperti Claude Code, Codex, dan OpenCode dari dashboard atau terminal 9FlowGo, tanpa Node.js.
---

# Memasang tool dari 9FlowGo

19 tool coding dan Odysseus bisa dipasang langsung dari 9FlowGo, tanpa menyiapkan Node.js dan tanpa hak administrator.

## Dari dashboard

Buka tool-nya di **Alat CLI**, tekan **Pasang**, lalu konfirmasi. Tombol **Perbarui** berubah warna kalau ada versi baru.

## Dari terminal

Bisa juga saat 9FlowGo tidak menyala:

```bash
9flow-go tools                  # memilih dari menu
9flow-go tools install claude
9flow-go tools update           # semua yang dipasang 9FlowGo
9flow-go tools remove claude
```

## Menghapus

Saat menekan **Hapus instalasi**, kamu memilih salah satu:

- **Programnya saja**: pengaturan, login, dan percakapan tetap ada.
- **Program dan semua datanya**: tidak bisa dibatalkan. Di terminal, tambahkan `--data`.

## Yang perlu diketahui

- Programnya diambil dari pembuatnya: npm, rilis GitHub, atau pemasang resminya.
- Letaknya di `~/.9flow-go/tools`, dan perintahnya bisa dipakai di setiap terminal baru. Kalau 9FlowGo dihapus beserta datanya, program di folder itu ikut terhapus.
- Tool yang kamu pasang sendiri tidak pernah disentuh.
- Hanya berlaku di komputer tempat 9FlowGo berjalan, dan tidak tersedia di dalam Docker.
