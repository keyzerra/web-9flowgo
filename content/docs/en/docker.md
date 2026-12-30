---
title: Run 9FlowGo in Docker or Docker Compose
description: Run the 9FlowGo image on a server with Docker or Docker Compose, set the password, keep your data in a volume, and update to a new version.
---

# Docker

The image is `ghcr.io/keyzerra/9flowgo`, for Intel, AMD, and ARM processors.

## Run it

Replace `change-this-password` with your own password:

```bash
docker run -d --name 9flow-go --restart unless-stopped \
  -p 127.0.0.1:20128:20128 \
  -v 9flow-go-data:/app/data \
  -e INITIAL_PASSWORD=change-this-password \
  ghcr.io/keyzerra/9flowgo:latest
```

Open `http://127.0.0.1:20128`, then sign in with that password. `INITIAL_PASSWORD` is required, because the default password `123456` is not accepted from outside the container.

## Docker Compose

Save [docker-compose.yml](https://github.com/keyzerra/9FlowGo/blob/main/docker-compose.yml) in a folder, then create a `.env` file next to it:

```
INITIAL_PASSWORD=change-this-password
```

```bash
docker compose up -d
```

## Update

```bash
docker compose pull
docker compose up -d
```

Your data is safe in the volume. The dashboard tells you when a new version is out, but it cannot install it by itself in Docker.

## What is different in Docker

- **CLI Tools** changes settings inside the container, not on your computer. Install 9FlowGo on your computer, then run `9flow-go connect http://127.0.0.1:20128`.
- **Installing tools** is not available.
- **MITM and tunnels** cannot be turned on from inside the container. For access from outside, use a reverse proxy.
- **Ollama on your computer** is at `http://host.docker.internal:11434`. On Linux without Compose, add `--add-host=host.docker.internal:host-gateway`.
