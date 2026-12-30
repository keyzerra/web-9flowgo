---
title: 9FlowGo terminal commands and settings
description: All 9flow-go commands for starting, serving, updating, and resetting 9FlowGo, plus how to change the port and the environment variables you can set.
---

# Terminal commands

Almost everything can be done from the dashboard. These commands are useful for servers, scripts, and getting back in.

## List of commands

| Command | What it does |
|---|---|
| `9flow-go` | Starts 9FlowGo and shows the menu |
| `9flow-go serve` | Runs without the menu, for servers |
| `9flow-go tray` | Runs with an icon in the system tray |
| `9flow-go menu` | Manages a 9FlowGo that is already running |
| `9flow-go tools` | Installs, updates, or removes coding tools |
| `9flow-go connect <address>` | Points the tools on this computer at a 9FlowGo server |
| `9flow-go show` | Shows the 9FlowGo settings in each tool |
| `9flow-go autostart enable` | Starts automatically when you log in |
| `9flow-go reset-password` | Goes back to the first password |
| `9flow-go import-9router` | Brings data from 9Router |
| `9flow-go uninstall` | Removes 9FlowGo |

Add `--help` for the full explanation.

## Use another port

```bash
9flow-go --port 20200
```

After changing the port, open each tool in **CLI Tools** and click **Apply** again so its address changes too.

## Settings through variables

| Variable | Default | What it does |
|---|---|---|
| `PORT` | `20128` | The port to use |
| `HOSTNAME` | `127.0.0.1` | The address that accepts connections |
| `DATA_DIR` | `~/.9flow-go` | Where data is stored |
| `INITIAL_PASSWORD` | `123456` | The password until you change it |
| `LOG_LEVEL` | `info` | `debug` logs every request |
| `UPDATE_CHECK_URL` | GitHub releases | `off` turns off the check for new versions |

The full list is in the [technical reference](https://github.com/keyzerra/9FlowGo/blob/main/docs/referensi.md) (in Indonesian).
