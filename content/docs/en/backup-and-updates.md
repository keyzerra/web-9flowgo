---
title: Back up, restore, and update 9FlowGo
description: Download a backup of your accounts, combos, and keys, restore it on another computer, find where the data is stored, and update 9FlowGo safely.
---

# Backup and updates

All your data is in one folder, so it is easy to back up and move.

## Make a backup

Open **Settings**, then click **Download Backup**. To restore, choose **Import Backup** in the same place. What you have now is replaced by the backup.

> A backup file contains your accounts and keys as plain text. Keep it somewhere safe, and don't send it to anyone.

## Where the data is

The database and its secret keys are in `~/.9flow-go`. You can choose another folder with `DATA_DIR`.

## Update

When a new version is out, the option appears in the terminal menu and in the dashboard. Nothing is installed without your approval.

You can also run the [install command](/docs/install/) again. Your data stays.

What changed in each version is in the [changelog](https://github.com/keyzerra/9FlowGo/blob/main/CHANGELOG.md).
