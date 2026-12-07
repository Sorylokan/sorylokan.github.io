---
title: WEB•UI docs
project: webui
tab: Docs
tab_order: 1
permalink: /work/webui/docs/
---

## Global variables

WEB•UI and Streamer.bot talk through two global variables:

| Variable | What it holds | Required |
| --- | --- | --- |
| `WEBWUI_WebhookPayload` | The full JSON payload of the message | Yes |
| `WEBWUI_WebhookURL` | The Discord webhook URL, set in the interface or as an argument | No, see below |

If you leave the webhook URL empty in the interface, set `WEBWUI_WebhookURL` as an argument in Streamer.bot before the send step.

### Loading a payload from another variable

To edit a payload you stored under your own name, say `MyCustomPayload`:

1. In Streamer.bot, add a **Global Variable Get** sub-action.
2. Set **Variable Name** to `MyCustomPayload`.
3. Set **Destination Variable** to `WEBWUI_WebhookPayload`.

The interface then picks it up like any other payload:

```text
Trigger → Global Variable Get (MyCustomPayload → WEBWUI_WebhookPayload) → Execute action
```

## Streamer.bot variables

Any Streamer.bot variable works inside a payload:

- `%argument%` for arguments passed by the trigger or a sub-action;
- `~globalVariable~` for global variables, which persist between sessions.

```text
Title:       %user% just subscribed!
Description: Welcome to ~streamerName~'s community!
Image URL:   %userProfileImage%
```

Three things to keep in mind:

1. Every variable must exist before the message is sent.
2. The action needs a trigger that actually fills those variables.
3. **Test webhook** in the interface sends the text as is: it does not resolve Streamer.bot variables.

More in the Streamer.bot docs: [variables](https://docs.streamer.bot/guide/variables), [trigger variables](https://docs.streamer.bot/api/triggers), [sub-action variables](https://docs.streamer.bot/api/sub-actions).

## About the preview

The preview uses placeholders for the sender:

| Element | Shown in the preview | Sent to Discord |
| --- | --- | --- |
| Username | `WEB•UI - Announcement` | What you typed, or the webhook's own name |
| Avatar | The WEB•UI icon | What you set, or the webhook's own avatar |

If you set neither, Discord uses the name and avatar you gave the webhook in your server settings.

The preview is close to Discord, not identical: colours, font sizes, markdown and image scaling can differ a little. Check the result in a test channel before you rely on it.

## Load config

**Load config** pulls a saved payload from Streamer.bot back into the interface.

It replaces everything you have open: message, webhook settings, embeds, fields and images. Use **Export JSON** first if you want to keep your current work.
{: .warning}

1. Make sure the payload is saved in a global variable (`WEBWUI_WebhookPayload` by default).
2. Connect the interface to Streamer.bot over WebSocket.
3. Type the variable name if it isn't the default one.
4. Click **Load config** and confirm.

## Tips

A workflow that avoids surprises: design in the interface, save to Streamer.bot, send it to a test channel with real variables, adjust, then switch to your real channel.

- Name variables after what they hold: `%subscriberName%`, not `%var1%`.
- Keep one payload per kind of message and reuse it, so every announcement looks the same.
- Discord limits: 4096 characters per embed description, 10 embeds per message.
- Host images somewhere fast; Discord fetches them when the message is posted.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Variables show up as literal text | They weren't defined when the action ran. |
| Nothing is sent | The WebSocket connection, the value of `WEBWUI_WebhookURL`, or an invalid variable in the payload. |
| Discord doesn't look like the preview | Expected in small ways. Test in a real channel. |
| Load config does nothing | The variable name must match exactly, case included. |
| An image doesn't show in the preview | It may be too large or in a format the preview can't read. Try sending it. |
| An image doesn't show in Discord | The URL must be public and reachable by Discord. |
