---
title: FAQ about price, limits, privacy, and OpenRouter
description: Is 9FlowGo free? What happens when a limit runs out? Is my data safe? How is it different from OpenRouter? Short answers to common questions.
---

# FAQ

The questions people ask most about price, safety, and how 9FlowGo works.

## Is it free?

9FlowGo is free and open source under the MIT license. What may cost money is the models, at each provider's price. Some have a free tier with limits they set, such as Gemini, OpenRouter, NVIDIA NIM, and Cloudflare.

## What happens when a limit runs out?

9FlowGo tries the next account at the same provider. If you use a [combo](/docs/combos/), it then moves to the next model, including models from other providers. If everything has run out, your request fails until one of the quotas resets.

## Is my data safe?

Your accounts, keys, and history are stored on your computer, and 9FlowGo only accepts connections from that computer unless you open it up. Two things to keep in mind:

- Your requests still go to the provider you chose, and their privacy policy applies.
- The database and backup files store credentials as plain text. Don't share them.

## Does 9FlowGo send data to its maker?

No. 9FlowGo only asks GitHub for the latest version number, at most once an hour while you use it. You can turn this off with `UPDATE_CHECK_URL=off`.

## How is it different from OpenRouter?

OpenRouter is an online service with its own billing. 9FlowGo runs on your computer and uses accounts you already have. OpenRouter can be one of them.

## Can a team use it?

Yes. Run it on a server, give each person [a key with its own limits](/docs/api-keys/), and protect the dashboard with a strong password.

## Is it affiliated with Anthropic, OpenAI, or 9Router?

No. Their names and logos belong to their owners. 9FlowGo started from the code of 9Router, which is also MIT licensed.
