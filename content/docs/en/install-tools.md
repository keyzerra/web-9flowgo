---
title: Install AI coding tools without Node.js
description: Install, update, and remove 19 AI coding tools such as Claude Code, Codex, and OpenCode from the 9FlowGo dashboard or terminal, without Node.js.
---

# Install tools from 9FlowGo

19 coding tools and Odysseus can be installed straight from 9FlowGo, without setting up Node.js and without administrator rights.

## From the dashboard

Open the tool in **CLI Tools**, click **Install**, then confirm. The **Update** button changes color when a new version is out.

## From the terminal

This also works while 9FlowGo is not running:

```bash
9flow-go tools                  # choose from a menu
9flow-go tools install claude
9flow-go tools update           # everything 9FlowGo installed
9flow-go tools remove claude
```

## Remove a tool

When you click **Uninstall**, you choose one of these:

- **Only the program**: settings, logins, and conversations stay.
- **The program and all its data**: this cannot be undone. In the terminal, add `--data`.

## Good to know

- Programs come from their makers: npm, GitHub releases, or the official installer.
- They live in `~/.9flow-go/tools`, and their commands work in every new terminal. If you remove 9FlowGo along with its data, the programs in that folder are removed too.
- Tools you installed yourself are never touched.
- This only works on the computer where 9FlowGo runs, and is not available inside Docker.
