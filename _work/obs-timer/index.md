---
title: OBS Timer
project: obs-timer
permalink: /work/obs-timer/
num: 4
category: streamerbot
tagline: A countdown for Starting Soon and BRB scenes, started from any Streamer.bot trigger.
mark: T
needs: Streamer.bot, OBS with a text source
---

A countdown shown in OBS, for Starting Soon and break scenes. You start it from any Streamer.bot trigger (a chat command, a channel point reward, a sub…) and choose what happens when it reaches zero: show a message, switch scene, start over, or keep counting into negative time.

Everything is set with arguments in Streamer.bot, so you never have to touch the script. The look of the timer is up to you in OBS.

I built this while learning, so feedback is very welcome.

## Arguments

| Argument | What it does |
| --- | --- |
| `textSourceName` | The OBS text (GDI+) source that shows the countdown. |
| `timerStart` | Where the countdown starts, as `hh:mm:ss` or `mm:ss`. |
| `timerOutcome` | What happens at zero: `message`, `scene`, `restart` or `continue`. |
| `actionDetail` | The message to show, or the scene to switch to. |

The four outcomes:

- `message` shows the text of `actionDetail` in the source.
- `scene` switches to the OBS scene named in `actionDetail`.
- `restart` starts again from `timerStart`.
- `continue` keeps counting below zero: `-00:01`, `-00:02`…

With `continue`, the timer stops by itself at -2:00 so it doesn't run forever. You can change that limit on line 8 of the script.
{: .warning}

## Examples

**A message at the end.** `textSourceName` = `CountdownTimer`, `timerStart` = `02:30`, `timerOutcome` = `message`, `actionDetail` = `Let's go!`. Counts down from 2:30, then shows "Let's go!".

**Switch scene.** `textSourceName` = `Timer`, `timerStart` = `05:00`, `timerOutcome` = `scene`, `actionDetail` = `LiveScene`. Counts down from 5:00, then switches to LiveScene.

**Loop.** `textSourceName` = `CountdownTimer`, `timerStart` = `01:00`, `timerOutcome` = `restart`. Counts down from 1:00 and starts over at zero.

**Run late.** `textSourceName` = `CountdownTimer`, `timerStart` = `00:30`, `timerOutcome` = `continue`. Counts down from 30 seconds, then goes negative to show how late you are.

Tell me how it works on your stream, or what you'd add, on the Streamer.bot Discord.
