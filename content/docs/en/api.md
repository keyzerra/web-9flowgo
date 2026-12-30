---
title: OpenAI and Anthropic compatible API
description: Call 90+ AI providers through one local API that follows the OpenAI, Anthropic, and Gemini formats. Examples with curl and Python, and every address.
---

# Use the API

9FlowGo follows the OpenAI, Anthropic, and Gemini formats, so existing libraries work right away.

## Example with curl

```bash
curl http://127.0.0.1:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_9FLOWGO_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "provider/model", "messages": [{"role": "user", "content": "Hello"}]}'
```

## Example with Python

```python
from openai import OpenAI

client = OpenAI(base_url="http://127.0.0.1:20128/v1", api_key="YOUR_9FLOWGO_KEY")
answer = client.chat.completions.create(
    model="provider/model",
    messages=[{"role": "user", "content": "Hello"}],
)
print(answer.choices[0].message.content)
```

Set `model` to `provider/model` or the name of a [combo](/docs/combos/). The list is at `GET /v1/models`.

## Available addresses

| Address | Format |
|---|---|
| `POST /v1/chat/completions` | OpenAI Chat Completions |
| `POST /v1/responses` | OpenAI Responses |
| `POST /v1/messages` | Anthropic Messages |
| `POST /v1beta/models/{model}:generateContent` | Google Gemini |
| `POST /v1/embeddings` | Embeddings |
| `POST /v1/images/generations` | Images |
| `POST /v1/audio/speech` | Text to speech |
| `POST /v1/audio/transcriptions` | Speech to text |
| `POST /v1/search`, `POST /v1/web/fetch` | Search and web pages |
| `GET /v1/models` | Models you can use |
