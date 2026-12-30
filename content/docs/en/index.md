---
title: Connect AI accounts and coding tools | 9FlowGo Docs
description: How 9FlowGo works, how to install it, and how to connect Claude Code, Codex, Cursor, and other coding tools to 90+ AI providers through one address.
---

# 9FlowGo Docs

9FlowGo is one address for all your AI accounts. These docs explain how it works, how to install it, and how to connect the coding tools you already use.

## How it works

A coding tool can usually use only one account. When that account hits its limit, your work stops too. 9FlowGo sits in between: your tool sends to one address, and 9FlowGo picks the account.

<div class="flow" role="img" aria-label="Your tools send requests to 9FlowGo, and 9FlowGo passes them to one of your accounts."><span>Your tools</span><i data-icon="arrow_forward"></i><b>9FlowGo</b><i data-icon="arrow_forward"></i><span>Your accounts</span></div>

When an account hits its limit or fails, 9FlowGo tries the next one. Your tool keeps the same address and key, so there is nothing to change.

### Words you will see often

- **Provider**: a company that offers AI models, such as Anthropic, OpenAI, or Gemini. More than 90 are ready to use.
- **Account**: your own login or API key at a provider. One provider can have several accounts.
- **Combo**: several models under one name. If the first model cannot answer, the next one is used.
- **9FlowGo key**: the key your tools use to get into 9FlowGo. It is not the same as a provider's API key.

## Before you start

- **You need your own account or API key.** 9FlowGo is free, but each provider sets the price and limits of its models. Some have a free tier.
- **The computer has to be on.** 9FlowGo runs on your computer, so other tools can only use it while it is running.
- **Your requests still go to the provider.** Accounts and keys are stored on your computer, but the questions and code you send reach the provider you chose.
- **Check your provider's terms.** Some do not allow their accounts to be used through other apps.

## Quick start

1. [Install 9FlowGo](/docs/install/) with one command.
2. Type `9flow-go`, then [open the dashboard and sign in](/docs/first-steps/).
3. [Connect your AI accounts](/docs/providers/) in **Providers**.
4. [Point your tool at 9FlowGo](/docs/claude-code/) in **CLI Tools**, then click **Apply**.

> Already using 9Router? You can [bring your accounts, combos, and keys](/docs/from-9router/) with you.
