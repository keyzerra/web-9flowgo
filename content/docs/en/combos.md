---
title: Automatic model fallback with combos
description: Group several AI models under one name. When one hits its limit or fails, 9FlowGo moves to the next with fallback, round robin, fastest, or smart routing.
---

# Combos

A combo puts several models under one name. Your tool uses that name, and 9FlowGo picks the model.

![The Combo & Vision Adapter page with a few combos](combos.webp)

## Create a combo

1. Open **Combo & Vision Adapter**, then click **Create Combo**.
2. Give it a name, for example `main-coding`.
3. Add models, starting with the one you want most.
4. Choose how the model is picked, then save.

After that, `main-coding` shows up as a model in all your tools.

## How the model is picked

| Strategy | What happens | Good for |
|---|---|---|
| **Fallback** | Tried in order, moves on when one fails | Everyday use |
| **Round Robin** | Takes turns | Spreading the load over several accounts |
| **Fastest** | New conversations start with the model that answers soonest | When waiting bothers you most |
| **Smart Router** | A small model picks the best match | Mixed questions |
| **Fusion** | Several models answer and a judge combines them | Answers that matter |

**Fastest** measures how long each model takes, from the first word to the writing speed. A conversation stays on its model, which keeps the cache, unless that model fails or another is more than twice as fast. The combo shows the times it measured. They start over when 9FlowGo restarts.

**Fusion** sends the same question to several models, so it uses several times the tokens.

## An example that makes sense

To code without stopping, use **Fallback** in this order:

1. The best model from your subscription
2. An equivalent model from another provider
3. A cheap or free model as the last backup

> Switching providers too often can lose the cache, which uses more tokens. For long conversations, **Fallback** is usually cheaper than **Round Robin**.
