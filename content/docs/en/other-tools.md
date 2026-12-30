---
title: Connect Cursor, Cline, Copilot, and 25 more tools
description: Connect Cursor, Cline, GitHub Copilot, OpenCode, Kilo Code, and other coding tools to 9FlowGo, or any app that accepts an OpenAI compatible address.
---

# Other tools

28 tools are ready to connect from the dashboard, and other apps work too as long as you can change their API address.

![The CLI Tools page](cli-tools.webp)

## What is available

Claude Code, Codex, Cursor, Cline, GitHub Copilot, OpenCode, Kilo Code, Roo Code, Continue, Factory Droid, Qwen Code, Grok Build, Devin CLI, Antigravity, Kiro, Claude Cowork, Odysseus, Crush, ForgeCode, Hermes Agent, OpenClaw, DeepSeek TUI, OpenDesign, CodeWhale, Smelt, jcode, Pi, and Oh My Pi.

Almost all of them work the same way: open the tool in **CLI Tools**, choose a key and a model, then click **Apply**. Tools marked **Guide** show steps for you to follow, because their settings can only be changed inside the app.

## Apps that are not on the list

Look for "OpenAI compatible" or "base URL" in the app's settings, then enter:

| Field | Value |
|---|---|
| Base URL | `http://127.0.0.1:20128/v1` |
| API key | Your 9FlowGo key |
| Model | For example `main-coding`, or `provider/model` |

## Tools on another computer

**CLI Tools** changes settings on the computer where 9FlowGo runs. For another computer, install 9FlowGo there and point it at your server:

```bash
9flow-go connect http://server-address:20128
```

Add `--help` to see the options. The server has to be [reachable from outside](/docs/remote-access/).
