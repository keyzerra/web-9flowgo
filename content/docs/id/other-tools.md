---
title: Menyambungkan Cursor, Cline, Copilot, dan tool lain
description: Sambungkan Cursor, Cline, GitHub Copilot, OpenCode, Kilo Code, dan tool coding lain ke 9FlowGo, atau aplikasi apa pun yang cocok dengan OpenAI.
---

# Tool lainnya

Ada 28 tool yang siap disambungkan dari dashboard, dan aplikasi lain juga bisa selama alamat API-nya boleh diganti.

![Halaman Alat CLI](cli-tools.webp)

## Yang tersedia

Claude Code, Codex, Cursor, Cline, GitHub Copilot, OpenCode, Kilo Code, Roo Code, Continue, Factory Droid, Qwen Code, Grok Build, Devin CLI, Antigravity, Kiro, Claude Cowork, Odysseus, Crush, ForgeCode, Hermes Agent, OpenClaw, DeepSeek TUI, OpenDesign, CodeWhale, Smelt, jcode, Pi, dan Oh My Pi.

Caranya sama untuk hampir semuanya: buka tool-nya di **Alat CLI**, pilih key dan model, lalu tekan **Terapkan**. Yang bertanda **Guide** menampilkan panduan untuk diikuti sendiri, karena pengaturannya hanya bisa diubah dari dalam aplikasinya.

## Server MCP untuk OpenCode

Di halaman OpenCode pada **Alat CLI**, tekan **Tambah MCP** untuk menambah server tanpa membuka OpenCode:

- **Online**: isi URL server-nya.
- **Di komputer ini**: isi perintah yang menjalankannya.

Server yang kamu tambahkan langsung di OpenCode juga tampil, dan semuanya bisa dimatikan atau dihapus. Yang khusus untuk satu proyek tidak ditampilkan. Kalau file pengaturan OpenCode-mu berisi komentar, 9FlowGo hanya membacanya, supaya catatanmu tidak hilang.

## Aplikasi yang tidak ada di daftar

Cari pengaturan "OpenAI compatible" atau "base URL" di aplikasinya, lalu isi:

| Kolom | Isi |
|---|---|
| Base URL | `http://127.0.0.1:20128/v1` |
| API key | Key 9FlowGo-mu |
| Model | Misalnya `koding-utama`, atau `provider/model` |

## Tool di komputer lain

**Alat CLI** mengubah pengaturan di komputer tempat 9FlowGo berjalan. Untuk komputer lain, pasang 9FlowGo di sana lalu arahkan ke servermu:

```bash
9flow-go connect http://alamat-server:20128
```

Tambahkan `--help` untuk melihat pilihannya. Servernya harus [bisa dijangkau dari luar](/docs/remote-access/).
