---
title: Install 9FlowGo on Linux, Windows, or Docker
description: Install 9FlowGo with one command on Linux or Windows, run it in Docker, or build it from source. No administrator rights and nothing to set up first.
---

# Install 9FlowGo

One command is enough. You don't need administrator rights, and there is nothing to set up first.

## <i data-icon="linux"></i>Linux

Open Terminal, then run:

```bash
curl -fsSL https://raw.githubusercontent.com/keyzerra/9FlowGo/main/install.sh | sh
```

## <i data-icon="windows"></i>Windows

Open PowerShell, then run:

```powershell
irm https://raw.githubusercontent.com/keyzerra/9FlowGo/main/install.ps1 | iex
```

> **Windows shows a warning?** 9FlowGo is not digitally signed yet, so Windows may ask first. The code and every release file are open on [GitHub](https://github.com/keyzerra/9FlowGo/releases/latest).

On Linux and Windows, the script picks the right file, checks that the download is intact, and makes `9flow-go` available in every **new** terminal.

## <i data-icon="docker"></i>Docker

A good fit for servers. A few things work differently, so read the [Docker page](/docs/docker/).

## <i data-icon="laptop_mac"></i>Mac

There is no ready-made build yet. It will follow once it has been tested on a Mac. For now, use [Docker](/docs/docker/) or build from source.

## From source

You need [Go](https://go.dev/dl/) 1.27 or newer, [Node.js](https://nodejs.org/) 22 or newer, and `make`:

```bash
git clone https://github.com/keyzerra/9FlowGo.git
cd 9FlowGo
make build
./9flow-go
```

## Uninstall

```bash
9flow-go uninstall
```

This stops 9FlowGo, restores the settings of your coding tools, then removes the program. It asks before each part, including whether to delete your accounts, keys, and history.
