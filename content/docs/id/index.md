---
title: Sambungkan akun AI dan tool coding | Panduan 9FlowGo
description: Cara kerja 9FlowGo, cara memasangnya, dan cara menyambungkan Claude Code, Codex, Cursor, dan tool lain ke 90+ provider AI lewat satu alamat.
---

# Panduan 9FlowGo

9FlowGo adalah satu alamat untuk semua akun AI-mu. Panduan ini menjelaskan cara kerjanya, cara memasangnya, dan cara menyambungkan tool coding yang sudah kamu pakai.

## Cara kerjanya

Tool coding biasanya hanya bisa memakai satu akun. Begitu limitnya habis, kerjaanmu ikut berhenti. 9FlowGo berdiri di tengah: tool-mu mengirim ke satu alamat, dan 9FlowGo yang memilih akunnya.

<div class="flow" role="img" aria-label="Tool-mu mengirim permintaan ke 9FlowGo, lalu 9FlowGo meneruskannya ke salah satu akunmu."><span>Tool-mu</span><i data-icon="arrow_forward"></i><b>9FlowGo</b><i data-icon="arrow_forward"></i><span>Akunmu</span></div>

Saat sebuah akun kena limit atau gagal, 9FlowGo mencoba akun berikutnya. Tool-mu tetap memakai alamat dan key yang sama, jadi tidak ada yang perlu diganti.

### Istilah yang sering muncul

- **Provider**: penyedia model AI, seperti Anthropic, OpenAI, atau Gemini. Ada lebih dari 90 yang siap dipakai.
- **Akun**: login atau API key milikmu di sebuah provider. Satu provider boleh punya beberapa akun.
- **Combo**: beberapa model dalam satu nama. Kalau model pertama tidak bisa menjawab, model berikutnya yang dipakai.
- **Key 9FlowGo**: kunci yang dipakai tool-mu untuk masuk ke 9FlowGo. Ini berbeda dari API key milik provider.

## Sebelum mulai

- **Kamu perlu akun atau API key sendiri.** 9FlowGo gratis, tetapi harga dan batas model ditentukan providernya. Beberapa provider punya tingkat gratis.
- **Komputernya harus menyala.** 9FlowGo berjalan di komputermu, jadi tool lain hanya bisa memakainya selama ia berjalan.
- **Isi permintaan tetap dikirim ke provider.** Akun dan key tersimpan di komputermu, tetapi pertanyaan dan kode yang kamu kirim sampai ke provider yang dipilih.
- **Periksa ketentuan providermu.** Sebagian tidak mengizinkan akunnya dipakai lewat aplikasi lain.

## Mulai cepat

1. [Pasang 9FlowGo](/docs/install/) dengan satu perintah.
2. Ketik `9flow-go`, lalu [buka dashboard dan masuk](/docs/first-steps/).
3. [Sambungkan akun AI-mu](/docs/providers/) di **Penyedia**.
4. [Arahkan tool-mu](/docs/claude-code/) di **Alat CLI**, lalu tekan **Terapkan**.

> Sudah memakai 9Router? Akun, combo, dan key-mu bisa [dibawa pindah](/docs/from-9router/).
