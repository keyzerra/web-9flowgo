---
title: Menghemat token di tool coding AI
description: Persingkat keluaran alat, jawaban model, dan konteks supaya kuotamu lebih awet. Fungsi tiap pengaturan Penghemat Token di 9FlowGo.
---

# Penghemat token

**Penghemat Token** mempersingkat isi permintaan dan jawaban, sehingga kuotamu lebih awet. Yang dinyalakan di sini berlaku untuk semua permintaan.

![Halaman Penghemat Token](token-saver.webp)

## Kompresi keluaran alat

Hasil perintah seperti `git`, `grep`, dan `ls` diringkas sebelum dikirim ke model. Ini tempat paling aman untuk memulai, karena keluaran seperti itu banyak bagian yang berulang.

## Kompresi keluaran LLM

Model diminta menjawab lebih singkat. Ada tiga tingkat: **Lite**, **Full**, dan **Ultra**. Makin tinggi, makin ringkas jawabannya. Matikan kalau kamu butuh penjelasan yang panjang.

## Jawaban di depan

Model langsung memulai dengan jawabannya, dalam kalimat biasa, tanpa basa-basi dan tanpa rangkuman di akhir. Lebih enak dibaca daripada **Kompresi keluaran LLM**. Keduanya bergantian: menyalakan yang satu mematikan yang lain.

## Kompresi konteks

Memakai program tambahan bernama Headroom, yang harus dipasang dulu.

> Nyalakan satu per satu, lalu bandingkan hasilnya di **Penggunaan**. Penghematan yang sebenarnya bergantung pada pekerjaanmu.
