---
title: YouTube Video Alert
project: youtube-video-alert
lang: fr
permalink: /fr/work/youtube-video-alert/
tagline: Publie ta dernière vidéo YouTube sur Discord via un webhook.
needs: Streamer.bot, un webhook Discord, une clé d'API Google gratuite
---

YouTube Video Alert (YVA) surveille ta chaîne YouTube et, quand une nouvelle vidéo sort, la publie sur ton Discord via un webhook, en mentionnant le rôle de ton choix.

## L'installer

Remplis quatre arguments. Sous chacun, un lien explique où trouver l'info :

1. l'URL de ton webhook Discord ;
2. l'ID du rôle à mentionner ;
3. l'ID de ta chaîne YouTube ;
4. une clé d'API Google (c'est gratuit).

Vérifie ensuite que le minuteur est activé dans les déclencheurs de l'action. C'est tout.

Quand tu crées la clé d'API, active aussi la [YouTube Data API v3](https://console.cloud.google.com/apis/library/youtube.googleapis.com) dans le même projet Google Cloud, sinon les requêtes échoueront. Le [guide de démarrage de Google](https://developers.google.com/youtube/v3/getting-started) l'explique.
{: .warning}

## À quelle fréquence

Le minuteur est réglé sur 12 heures : YVA cherche une nouvelle vidéo deux fois par jour. C'est un choix arbitraire, vu que je ne connais pas ton rythme de publication : change l'intervalle pour qu'il te corresponde.

Si un minuteur ne te convient pas, tu peux lancer l'action à heures fixes avec le [Date Time trigger](https://tawmae.github.io/date_time_trigger.html) de tawmae.
