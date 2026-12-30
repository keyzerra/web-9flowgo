---
title: Fix 9FlowGo errors 401, 429, and port 20128
description: Fix common 9FlowGo problems: command not found, port 20128 in use, a refused password, errors 401 and 429, and tools that ignore 9FlowGo.
---

# Troubleshooting

Find your symptom below. Most problems come from the port, the key, or an account login that has expired.

## The 9flow-go command is not found

Close the terminal, then open a new one. The installer adds the command for terminals opened after the installation.

## Port 20128 is already in use

Another program is using that port, often 9Router. Stop that program, or use [another port](/docs/commands/#use-another-port).

## The password 123456 is refused

The default password only works from the same computer. In Docker, use the `INITIAL_PASSWORD` you set. If you changed the password and forgot it, run `9flow-go reset-password`.

## A tool does not use 9FlowGo

1. Make sure 9FlowGo is running.
2. Open the tool in **CLI Tools**, then click **Apply** again.
3. Close the tool and run it again in a new terminal.

If you ever changed the port, the tool keeps the old address until you click **Apply**.

## Error 401

- **From 9FlowGo**: the key in the tool is wrong, turned off, or expired. Choose the right key, then click **Apply**.
- **From the provider**: the account's login has expired. Connect it again in **Providers**.

## Error 429

The account hit its limit. 9FlowGo tries another account if there is one. Add a second account or create a [combo](/docs/combos/) with a backup, and see when the quota resets in **Quota Tracker**.

## Still not working

Open **Console Log** in the dashboard to see the error message, then [open an issue on GitHub](https://github.com/keyzerra/9FlowGo/issues). Include your operating system, your 9FlowGo version, and the message. Remove any keys or email addresses first.
