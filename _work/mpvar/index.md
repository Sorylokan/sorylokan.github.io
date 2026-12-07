---
title: MPVar
project: mpvar
permalink: /work/mpvar/
num: 2
category: streamerbot
subtitle: Media Player Variables
tagline: Reads the current track from VLC or Foobar2000 into Streamer.bot global variables.
mark: M
version: "1.3"
updated: 2024-10-19
needs: Streamer.bot, VLC or Foobar2000
links:
  - label: Get it on Discord
    url: https://discord.com/channels/834650675224248362/1283489841836720128/1296993405087514645
---

MPVar reads what's playing in your local media player (title, artist, album cover) and stores it in Streamer.bot global variables. From there you can show the song on stream, post it in chat, or trigger anything you like when the track changes.

It started as VLC-TV, which only worked with VLC. MPVar supports Foobar2000 too, and is built so other players can be added later.

<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/uNSTX2XXsms" title="MPVar demo (older version, still accurate)" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>

## Set it up

1. Import MPVar into Streamer.bot. The latest version and screenshots are [on the Streamer.bot Discord](https://discord.com/channels/834650675224248362/1283489841836720128/1296993405087514645).
2. At the top of the sub-actions, open the **Settings** folder.
3. Set `%MPVar_Player%` to `VLC` or `Foobar`, then fill in the connection details below.

### VLC

Give MPVar the IP address, port and password of VLC's web interface. To turn that interface on:

1. In VLC, press **Ctrl + P** (Tools › Preferences).
2. At the bottom left, under **Show settings**, choose **All**.
3. Go to **Interface › Main interfaces › Lua**.
4. Set a password and a port, and note them down.
5. Save and restart VLC.

More detail in [this guide to VLC's web interface](https://github.com/azrafe7/vlc4youtube/blob/master/instructions/how-to-enable-vlc-web-interface.md).

### Foobar2000

No password needed, but Foobar needs a plugin and the MPVar template:

1. Install the [foo_httpcontrol](https://bitbucket.org/oblikoamorale/foo_httpcontrol/downloads/) component (`foo_httpcontrol_0_97_28.fb2k-component`). Its readme has useful tips.
2. Download the MPVar template and open its readme in your browser.
3. Go to `http://<your IP>:<your port>/MPVar/`. If you see the MPVar page, you're done.

The step-by-step with screenshots is [on Discord](https://discord.com/channels/834650675224248362/1283489841836720128/1297019143056396319).

## History

### 1.3 — 19 Oct 2024

VLC-TV becomes MPVar: Foobar2000 support, settings as arguments, room for more players, and clearer logs. Herobrine removed.

### VLC-TV 3 — 12 Feb 2024

The three actions merged into one, and variable names standardised with the `VLC-TV_` prefix.
