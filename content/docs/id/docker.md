---
title: Menjalankan 9FlowGo di Docker dan Docker Compose
description: Jalankan image 9FlowGo di server dengan Docker atau Docker Compose, atur kata sandinya, simpan datanya di volume, dan perbarui ke versi baru.
---

# Docker

Image-nya `ghcr.io/keyzerra/9flowgo`, untuk prosesor Intel, AMD, dan ARM.

## Menjalankan

Ganti `change-this-password` dengan kata sandimu:

```bash
docker run -d --name 9flow-go --restart unless-stopped \
  -p 127.0.0.1:20128:20128 \
  -v 9flow-go-data:/app/data \
  -e INITIAL_PASSWORD=change-this-password \
  ghcr.io/keyzerra/9flowgo:latest
```

Buka `http://127.0.0.1:20128`, lalu masuk dengan kata sandi itu. `INITIAL_PASSWORD` wajib diisi, karena kata sandi bawaan `123456` tidak diterima dari luar container.

## Docker Compose

Simpan [docker-compose.yml](https://github.com/keyzerra/9FlowGo/blob/main/docker-compose.yml) di sebuah folder, lalu buat berkas `.env` di sampingnya:

```
INITIAL_PASSWORD=change-this-password
```

```bash
docker compose up -d
```

## Memperbarui

```bash
docker compose pull
docker compose up -d
```

Datamu aman di dalam volume. Dashboard memberi tahu kalau ada versi baru, tetapi tidak bisa memasangnya sendiri di Docker.

## Yang berbeda di Docker

- **Alat CLI** mengubah pengaturan di dalam container, bukan di komputermu. Pasang 9FlowGo di komputermu, lalu jalankan `9flow-go connect http://127.0.0.1:20128`.
- **Memasang tool** tidak tersedia.
- **MITM dan tunnel** tidak bisa dinyalakan dari dalam container. Untuk akses dari luar, pakai reverse proxy.
- **Ollama di komputermu** ada di `http://host.docker.internal:11434`. Di Linux tanpa Compose, tambahkan `--add-host=host.docker.internal:host-gateway`.
