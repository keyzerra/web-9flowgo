---
title: Pindah model AI otomatis dengan combo
description: Gabungkan beberapa model AI dalam satu nama. Saat satu model kena limit atau gagal, 9FlowGo pindah ke model berikutnya secara otomatis.
---

# Combo

Combo menggabungkan beberapa model dalam satu nama. Tool-mu cukup memakai nama itu, dan 9FlowGo yang memilih modelnya.

![Halaman Combo & Vision Adapter dengan beberapa combo](combos.webp)

## Membuat combo

1. Buka **Combo & Vision Adapter**, lalu tekan **Buat Kombinasi**.
2. Beri nama, misalnya `koding-utama`.
3. Tambahkan model, dari yang paling ingin dipakai.
4. Pilih cara memilih modelnya, lalu simpan.

Setelah itu, `koding-utama` muncul sebagai pilihan model di semua tool.

## Cara memilih model

| Cara | Yang terjadi | Cocok untuk |
|---|---|---|
| **Fallback** | Dicoba berurutan, pindah kalau gagal | Pemakaian sehari-hari |
| **Putaran Bulat** | Bergiliran | Membagi beban ke beberapa akun |
| **Tercepat** | Percakapan baru dimulai dengan model yang paling cepat menjawab | Kalau menunggu paling mengganggumu |
| **Smart Router** | Model kecil memilihkan yang paling cocok | Pertanyaan yang beragam |
| **Fusi** | Beberapa model menjawab, satu juri menggabungkan | Jawaban penting |

**Tercepat** mengukur waktu tiap model, dari kata pertama sampai kecepatan menulisnya. Percakapan tetap di modelnya supaya cache tidak hilang, kecuali model itu gagal atau ada yang lebih dari dua kali lebih cepat. Waktu yang terukur tampil di combo-nya, dan diukur ulang setiap 9FlowGo dinyalakan kembali.

**Fusi** mengirim pertanyaan yang sama ke beberapa model, jadi pemakaian tokennya juga berlipat.

## Contoh yang masuk akal

Untuk ngoding tanpa berhenti, pakai **Fallback** dengan urutan:

1. Model terbaik dari akun langgananmu
2. Model setara dari provider lain
3. Model murah atau gratis sebagai cadangan terakhir

> Terlalu sering berganti provider bisa membuat cache hilang, sehingga token lebih boros. Untuk percakapan panjang, **Fallback** biasanya lebih hemat daripada **Putaran Bulat**.
