---
title: Start 9FlowGo and open the dashboard
description: Start 9FlowGo from the terminal, open the dashboard, sign in with the first password, and change it before you connect your AI accounts.
---

# First steps

Once it is installed, start 9FlowGo, open the dashboard, and change the password.

## Start it

Open a new terminal, then type:

```bash
9flow-go
```

A menu appears. Move with the arrow keys, then press Enter.

| Option | What it does |
|---|---|
| Open the dashboard | Opens the dashboard in your browser |
| Terminal menu | Manages everything without a browser |
| Coding tools | Installs, updates, or removes coding tools |
| Hide to the system tray | Keeps 9FlowGo running after you close the terminal |
| Exit | Stops 9FlowGo |

> Closing the terminal also stops 9FlowGo. Choose **Hide to the system tray** to keep it running.

## Sign in to the dashboard

Choose **Open the dashboard**, or go to this address:

```
http://127.0.0.1:20128
```

The first password is `123456`, and it only works from the same computer.

## Change the password

Open **Settings**, find **Security**, then enter a new password. Do this before you open 9FlowGo to other devices.

Forgot your password? Run this on the computer where 9FlowGo is running, then sign in with the first password:

```bash
9flow-go reset-password
```

## Next

Now [connect your AI accounts](/docs/providers/).
