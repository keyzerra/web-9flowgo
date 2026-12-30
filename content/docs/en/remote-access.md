---
title: Open 9FlowGo from other devices
description: Use 9FlowGo from your phone, another laptop, or a server through Cloudflare Tunnel, Tailscale Funnel, your home network, or a reverse proxy.
---

# Access from other devices

By default, 9FlowGo can only be opened from its own computer. You can open it up for your phone, another laptop, or a server.

> **Change the password first** in **Settings**. The default password `123456` is refused from other devices.

## Tunnel or Tailscale

The easiest way in from outside your home. Open **Endpoint & Key**, then click **Enable** on one of them:

- **Tunnel** creates a public address through Cloudflare, without an account.
- **Tailscale** creates a public address through Tailscale Funnel. You need a Tailscale account.

Both are **public**: anyone who knows the address can open the sign-in page.

## Home or office network

Allow connections from other computers on the same network:

```bash
9flow-go --host 0.0.0.0
```

Then open `http://computer-ip-address:20128` from another device. Your firewall may need to allow port 20128.

## A server on the internet

Run it with `9flow-go serve` or [Docker](/docs/docker/), put a reverse proxy with HTTPS in front of it, such as Caddy or nginx, then set `PUBLIC_URL` to the address people open.

For teams, the dashboard can also use OIDC or SAML sign-in.
