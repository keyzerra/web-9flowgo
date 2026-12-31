---
title: Save tokens in AI coding tools
description: Shorten tool output, model answers, and context before they use up your quota. What each Token Saver setting in 9FlowGo does and where to start.
---

# Token saver

**Token Saver** shortens requests and answers so your quota lasts longer. What you turn on here applies to every request.

![The Token Saver page](token-saver.webp)

## Compress tool output

The output of commands such as `git`, `grep`, and `ls` is condensed before it goes to the model. This is the safest place to start, because output like that repeats itself a lot.

## Compress LLM output

The model is asked to answer more briefly. There are three levels: **Lite**, **Full**, and **Ultra**. The higher the level, the shorter the answer. Turn it off when you need a long explanation.

## Answer first

The model starts with the answer itself, in normal sentences, and leaves out small talk and the recap at the end. It is easier to read than **Compress LLM output**. The two take turns: turning one on turns the other off.

## Compress context

Uses an extra program called Headroom, which has to be installed first.

> Turn them on one at a time, then compare the results in **Usage**. What you really save depends on your work.
