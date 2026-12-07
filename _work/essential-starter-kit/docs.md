---
title: Essential Starter Kit docs
project: essential-starter-kit
tab: Docs
tab_order: 1
permalink: /work/essential-starter-kit/docs/
---

The kit isn't just a list of commands. It's a set of organised actions with their triggers already set: automations that run on their own, commands for your viewers, and tools for your moderators. It's meant as a starting point you'll change, which is also the best way to learn Streamer.bot.

## Install

Before you start, check that Streamer.bot is up to date and Twitch is connected. A Discord bot is only needed for the live announcement.

1. Open Streamer.bot and go to **Actions**.
2. Click **Import**.
3. Paste the import string or load the file, then confirm.

New folders and actions show up when it worked.

## Automations

These run in the background.

### Discord announcement

When your stream goes live, it builds an embed and sends it to your Discord channel.

Check that the bot can send messages and embed links in that channel, that the channel ID is right, and whether you want a role ping.

### Chat announcements

Posts messages in chat at an interval. You can change the interval, the messages, and turn it on or off.

Keep it light: a chat should feel alive, not automated. Don't set the interval too short.

### Greets

Welcomes viewers when they enter chat. Greeting everyone can get noisy on busy streams, so consider a cooldown and make sure the same person isn't greeted twice. It's kept simple on purpose, so you can build on it.

### Auto delete links

Detects links in chat, deletes the message and times out the sender. It cuts spam right away, but it doesn't replace a human moderator. It works well together with exemptions for VIPs and moderators, and with `!authorizelink` for one-off exceptions.

## Commands

### `!dadjokes`

Sends a random dad joke from a list. Add your own jokes to the list, or plug in a joke API later.

### `!headsortails <heads or tails>`

A coin toss. A good first example of variables, random picks and conditions. You could add points, VIP rewards or a cooldown.

### `!FiftyFever <0-50>`

A small gamble that gives VIP for a limited time. It shows temporary rewards and time-based roles. Ideas to extend it: tie it to channel points, or keep a leaderboard.

## Moderator tools

These only work for moderators.

- **Slow mode**: turn it on fast during a raid, a heated discussion or a busy moment.
- **Set title / set category**: change the stream info mid-stream without the Twitch dashboard.
- **Authorize link**: lets one user post a link without being caught by auto delete.

## Command aliases

| Command | Aliases |
| --- | --- |
| `!HeadsOrTails <heads or tails>` | `!HdsOrTls`, `!HoT` |
| `!DadJokes` | `!Daddy`, `!DadJoke`, `!Jokes` |
| `!FiftyFever <0-50>` | `!Fifty`, `!Fever` |
| `!hug <@user>` | `!hugs`, `!cuddle`, `!cuddles` |
| `!Commands` | `!command`, `!cmds`, `!cmd`, `!cmdlist` |
| `!social` | `!socials`, `!link`, `!links` |
| `!discord` | `!dsc`, `!dscrd`, `!dc` |
| `!lurk` | `!lurker`, `!lurks`, `!lurkers` |
| `!FollowStats` | `!FollowStat`, `!FStats`, `!FStat`, `!FollowAge`, `!FAge` |

Moderators only:

| Command | Aliases |
| --- | --- |
| `!AuthorizeLink <@user>` | `!PermLink` |
| `!FollowersOnly <minutes>` | `!FollowerOnly`, `!FollowOnly`, `!Followers`, `!Follower` |
| `!EmoteOnly` | `!Emote`, `!EmOnly` |
| `!SubscribersOnly` | `!SubscriberOnly`, `!SubOnly` |
| `!Slow <seconds>` | `!SlowOff` |
| `!so` | `!Shout`, `!Shoutout` |
| `!SetTitle <new title>` | |
| `!SetCategory <new category>` | `!SetGame` |

## Make it yours

Rename the actions, rewrite the chat replies, change the cooldowns, add your own variables, duplicate a command and experiment. Nothing in the kit is meant to stay as it is.

If the kit helps you, you can support it on [Ko-fi](https://ko-fi.com/s/459b3b6797). No obligation: if it's useful to you, that's already a win.
