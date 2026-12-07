---
title: WEB•UI
project: webui
num: 7
category: streamerbot
subtitle: Webhook Embed Builder
tagline: Build Discord embeds visually, then use them in any Streamer.bot action. What you see is what Discord gets.
icon: https://sorylokan.github.io/WEBWUI-Web_Interface/WEBWUI_Icon.svg
version: Builder 1.4.0 · Script 1.1.2
updated: 2026-02-14
needs: Streamer.bot with WebSocket on, a Discord webhook
featured: true
links:
  - label: Open the interface
    url: https://sorylokan.github.io/WEBWUI-Web_Interface/
  - label: Import into Streamer.bot
    url: "#install"
permalink: /work/webui/
---

Streamer.bot's *Basic Webhook* action only sends plain text. I wanted announcements that look like they belong to my stream, not like a generic bot wrote them. WEB•UI is my alternative to bots like MEE6, Streamcord or Pingcord, and it comes in two parts:

- a web interface where you design the embed with a live, Discord-style preview;
- a Streamer.bot action with a C# script that sends or edits the message through your webhook.

The interface saves the embed as a JSON payload in a Streamer.bot global variable. Design it once, reuse it in as many actions as you like.

<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/HmIqm_GuOG0" title="WEB•UI video tutorial" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>

## What it does

- Live preview while you edit, matching what Discord will show.
- Saves straight into Streamer.bot global variables over WebSocket.
- Variables inside any text: `%myArgument%` for action arguments, `~myGlobalVar~` for globals.
- Import and export JSON to back up or share an embed.
- Test a webhook from the browser, without touching Streamer.bot.

Good fits: stream start and end announcements, follows, subs and raids, game changes, or event posts for a community server.

## How it works

The interface has two panels. On the left you set the webhook, the message and the embeds with their fields. On the right you see the Discord preview, the generated JSON, and buttons to copy, export or import it.

When you save, WEB•UI writes the payload into the global variable `WEBWUI_WebhookPayload`. You can rename it.

To send it, add **Core → C# → Execute C# Method** to any action, pick the method group `[WEB•UI] > Mode`, then one of:

- `SendOnly` to send the message;
- `EditMode` to edit a message already posted.

| Variable | What it holds | Type |
| --- | --- | --- |
| `WEBWUI_WebhookPayload` | The full payload, as JSON | Global |
| `WEBWUI_WebhookURL` | A webhook URL that overrides the one in the payload | Argument |

Variables like `%user%` or `~followers~` are filled in by Streamer.bot at send time, not in the preview.

## Install

1. Get the import: download [WEBWUI-import.sb](https://github.com/Sorylokan/WEBWUI-Web_Interface/blob/main/Script/WEBWUI-import.sb), or copy the import string below.
2. Drag the file into Streamer.bot, or paste the string in **Import**.
3. Open the interface, design a message and save it.
4. Call the action from any trigger.

{% include copy.html src="/assets/sb/webui.txt" label="Copy the import string" %}

To save from the interface you need Streamer.bot running with its WebSocket server on, a Discord webhook URL and a recent browser. To send, Streamer.bot only needs a saved payload and an action with a trigger.

The C# script is [on GitHub](https://github.com/Sorylokan/WEBWUI-Web_Interface/blob/main/Script/WEBWUI-Sender.cs) if you want to read it.

## What's next

A desktop version that runs fully offline, without a browser.

Stuck? Ask me on the Streamer.bot Discord.
{: .note}
