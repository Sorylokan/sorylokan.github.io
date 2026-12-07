---
title: YouTube Video Alert
project: youtube-video-alert
permalink: /work/youtube-video-alert/
num: 1
category: streamerbot
tagline: Posts your latest YouTube video to Discord through a webhook.
mark: Y
needs: Streamer.bot, a Discord webhook, a free Google API key
---

YouTube Video Alert (YVA) checks your YouTube channel and, when a new video is out, posts it to your Discord through a webhook, with the role of your choice mentioned.

## Set it up

Fill in four arguments. Each one has a link underneath explaining where to find it:

1. your Discord webhook URL;
2. the ID of the role to mention;
3. your YouTube channel ID;
4. a Google API key (it's free).

Then make sure the timer in the action's triggers is enabled. That's it.

When you create the API key, also enable the [YouTube Data API v3](https://console.cloud.google.com/apis/library/youtube.googleapis.com) in the same Google Cloud project, or the requests will fail. Google's [getting started guide](https://developers.google.com/youtube/v3/getting-started) covers it.
{: .warning}

## How often it checks

The timer is set to 12 hours, so YVA looks for a new video twice a day. That's an arbitrary choice since I don't know how often you publish: change the interval to fit your rhythm.

If a timer doesn't suit you, you can trigger the action at set times with tawmae's [Date Time trigger](https://tawmae.github.io/date_time_trigger.html) instead.
