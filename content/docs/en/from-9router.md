---
title: Move from 9Router to 9FlowGo
description: Bring your accounts, combos, keys, and usage history from 9Router to 9FlowGo, its rewrite in Go, with one command or a backup file.
---

# Move from 9Router

9FlowGo is a rewrite of [9Router](https://github.com/decolua/9router) in Go. The dashboard feels the same, and you can bring your data.

## Bring your data

Stop 9FlowGo first, then run:

```bash
9flow-go import-9router
```

It copies your accounts, combos, keys, and usage history. Your 9Router data is left untouched.

If the data is somewhere else, name the file:

```bash
9flow-go import-9router --from /folder/data.sqlite
```

## With a backup file

Backup files can be restored in both apps. Download one from 9Router, then open **Settings** in 9FlowGo and choose **Import Backup**.

## Coding tools you already set up

Settings made by 9Router are still recognized. Open the tool in **CLI Tools** and click **Apply** once so it uses the new name.

> Both use port 20128. Stop 9Router first, or run 9FlowGo on [another port](/docs/commands/#use-another-port).

## What is different

- 9FlowGo does not need Node.js.
- It uses less memory and handles more requests at once. The numbers and how they were measured are on the [benchmark page](https://github.com/keyzerra/9FlowGo/blob/main/docs/benchmark.md).
- 9Router has been around longer, has a much larger community, and already runs on Mac.
