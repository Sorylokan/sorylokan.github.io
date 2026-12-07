---
title: "DscrdWWE: Resurgence"
project: dscrdwwe-resurgence
permalink: /work/dscrdwwe-resurgence/
num: 3
category: streamerbot
subtitle: Discord Webhook With Embed
tagline: Rich Discord embeds sent from Streamer.bot, edited live while you stream. Replaced by WEB•UI.
icon: /assets/img/dscrdwwe/logo.png
version: Beta 1.8
updated: 2024-10-24
links:
  - label: See WEB•UI instead
    url: /work/webui/
---

DscrdWWE: Resurgence lives on in [WEB•UI](/work/webui/): same idea, a cleaner architecture, and a web interface to design your embeds. New setups should start there.
{: .danger}

*Discord Webhook With Embed*, DscrdWWE for short, sends rich messages to Discord through a webhook, straight from Streamer.bot. Every part of the embed is set with arguments: content, title, description, links, images, colours. Any Streamer.bot variable works inside them.

Its trick is live editing: the message can update itself while you stream, so your community follows along in real time.

## Set it up

1. Import DscrdWWE into Streamer.bot.

   ![The Streamer.bot import window, with the DscrdWWE file dragged onto the import string field](/assets/img/dscrdwwe/step-1.png)

2. Right-click the template action and choose **Duplicate**. Keep the original as a reference, and read the Important Notes action next to it.

   ![Right-click menu on the DscrdWWE template action in Streamer.bot, with Duplicate highlighted](/assets/img/dscrdwwe/step-2.png)

3. Add the trigger you want, for example Twitch › Channel › Stream Online, or the Timed Actions trigger for live updates. You can also start it from another action with **Run Action**.

   ![Adding the Stream Online and Timed Actions triggers from the Streamer.bot trigger menu](/assets/img/dscrdwwe/step-3.png)

4. Another way to handle the update timer: enable it when the stream goes online and disable it when it goes offline.

   ![An action that enables the real-time update timer on Stream Online and disables it on Stream Offline](/assets/img/dscrdwwe/step-4.png)

Then set the arguments of your copy to shape the message.

## History

### Beta 1.8 — 24 Oct 2024

First public release. Cleaner code and logs, live embed updates, a call-to-action button (for show), and a script to delete the webhook.

### Beta 1.3 — 10 Oct 2024

Shared on request only. The code was rewritten to run fully inside Streamer.bot, without the external `.json` file on your computer. Added advanced embed options, message ID retrieval and clearer logs.

### Before that

DiscordWWE 2.5 and 2.3 (August 2024) added support for some Streamer.bot variables. It all started on 25 Aug 2024 as *DiscordWebhookWithEmbed* 1.0.
