---
title: Use Claude Code with any model
description: Connect Claude Code to 9FlowGo and run it with Claude, GPT, Gemini, DeepSeek, or any other model, with a backup account when a limit runs out.
---

# Claude Code

Use Claude Code with any model connected to 9FlowGo, including models from other providers.

![The Claude Code page in CLI Tools](claude-code.webp)

## Connect it

1. Open **CLI Tools**, then choose **Claude Code**.
2. Not installed yet? Click **Install**. 9FlowGo downloads it straight from its maker.
3. Choose the **API Key** to use.
4. Choose a model for each Claude tier: Fable, Opus, Sonnet, and Haiku.
5. Click **Apply**.

Open a new terminal, then run `claude` as usual.

## Use other models

Each tier can use a model from any provider or the name of a [combo](/docs/combos/). When Claude Code asks for Sonnet, 9FlowGo sends the request to the model you chose and translates the format.

Models other than Claude may behave a little differently, especially when they use tools and edit files. If the results are not good enough, try another model for that tier.

## Undo it

Click **Reset** on the same page. Claude Code goes back to its own settings.

> 9FlowGo changes settings on the computer it runs on. For other computers, see [Tools on another computer](/docs/other-tools/#tools-on-another-computer).
