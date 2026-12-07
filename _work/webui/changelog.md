---
title: WEB•UI changelog
project: webui
tab: Changelog
tab_order: 2
permalink: /work/webui/changelog/
---

WEB•UI has two parts with their own version numbers: the **Builder** (the web interface) and the **Sender** (the C# script in Streamer.bot).

## Sender

### 1.1.2 — 14 Feb 2026

Retries and logs.

- One retry flow, `PostWithRetryAsync()`, handles Discord's rate limit (429) using the `Retry-After` header or the JSON `retry_after`.
- `SendWebhookAsync()` and `SendWebhookWithIdStorageAsync()` use it, and store the message ID and timestamp when Discord returns them.
- `EnsureWaitTrue()` adds `wait=true` to webhook URLs so the message ID can be read.
- Long response bodies are truncated in the logs.

### 1.1.1 — 31 Jan 2026

Edit mode fixes.

- Fixed: the timestamp wasn't replaced in edit mode when `__AUTO_TIMESTAMP__` was present.
- Fixed: special characters in variables could break the JSON. They are now escaped with `JsonConvert.ToString()`.
- Edit mode now fully replaces the message: a missing `content`, `embeds` or `fields` is cleared instead of Discord keeping the old value.

### 1.1.0 — 31 Jan 2026

- One shared `HttpClient` instead of a new one per send. This fixes "Address already in use" and "This instance has already started one or more requests" errors when many webhooks fire at once.
- The `WEBWUI_WebhookURL` argument now takes priority over the URL in the payload, which makes switching between test and real channels easier.

## Builder

### 1.4.0 — 3 Feb 2026

- **Copy JSON** copies indented JSON; **Ctrl + click** copies it on one line. The notification says which one you got.

### 1.3.2 — 31 Jan 2026

- Fixed: the thumbnail didn't update in the preview when its URL was removed or added back.
- Fixed: empty fields were left out of the payload, so editing a message couldn't remove a field. All fields are now always sent, empty ones as `null` or an empty string.
- Modals moved out of `index.html` into their own module.

### 1.3.0 — 30 Jan 2026

"Less is more": a lighter interface and a theme switch.

- Light and dark themes, remembered between visits.
- Timestamp: one dropdown (None, Auto, Custom) instead of two checkboxes.
- Colour picker redesigned: a swatch next to a hex field.
- The field "inline" checkbox sits on the same line as the name.
- Fixed: markdown rendering, images flickering on each keystroke, embed fields, thumbnail and footer alignment, author fields shown before body fields, unreadable timestamp dropdown, notification and preview colours in light theme, colour picker.

### 1.1.0 — 28 Jan 2026

- Discord heading markdown (`#`, `##`, `###`, `-#`) in the preview and the embed.

### 1.0.1 — 28 Jan 2026

- Fixed thumbnail and footer alignment, a preview glitch and the order of author and body fields.

### 1.0.0 — 27 Jan 2026

First release: the visual editor with a live Discord preview, the Streamer.bot WebSocket connection, JSON import and export, several embeds and fields per message, Streamer.bot variables, and the C# sender.

Removed: Herobrine. (He was there, though.)
