---
title: API yang cocok dengan OpenAI dan Anthropic
description: Panggil 90+ provider AI lewat satu API lokal berformat OpenAI, Anthropic, dan Gemini. Ada contoh curl dan Python serta daftar alamatnya.
---

# Memakai API-nya

9FlowGo mengikuti format OpenAI, Anthropic, dan Gemini, jadi pustaka yang sudah ada bisa langsung dipakai.

## Contoh dengan curl

```bash
curl http://127.0.0.1:20128/v1/chat/completions \
  -H "Authorization: Bearer KEY_9FLOWGO_KAMU" \
  -H "Content-Type: application/json" \
  -d '{"model": "provider/model", "messages": [{"role": "user", "content": "Halo"}]}'
```

## Contoh dengan Python

```python
from openai import OpenAI

client = OpenAI(base_url="http://127.0.0.1:20128/v1", api_key="KEY_9FLOWGO_KAMU")
answer = client.chat.completions.create(
    model="provider/model",
    messages=[{"role": "user", "content": "Halo"}],
)
print(answer.choices[0].message.content)
```

Isi `model` dengan `provider/model` atau nama [combo](/docs/combos/). Daftarnya ada di `GET /v1/models`.

## Alamat yang tersedia

| Alamat | Format |
|---|---|
| `POST /v1/chat/completions` | OpenAI Chat Completions |
| `POST /v1/responses` | OpenAI Responses |
| `POST /v1/messages` | Anthropic Messages |
| `POST /v1beta/models/{model}:generateContent` | Google Gemini |
| `POST /v1/embeddings` | Embedding |
| `POST /v1/images/generations` | Gambar |
| `POST /v1/audio/speech` | Teks ke suara |
| `POST /v1/audio/transcriptions` | Suara ke teks |
| `POST /v1/search`, `POST /v1/web/fetch` | Pencarian dan halaman web |
| `GET /v1/models` | Model yang bisa dipakai |
