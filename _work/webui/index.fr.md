---
title: WEB•UI
project: webui
lang: fr
permalink: /fr/work/webui/
subtitle: Webhook Embed Builder
tagline: Compose tes embeds Discord visuellement, puis utilise-les dans n'importe quelle action Streamer.bot. Ce que tu vois est ce que Discord reçoit.
needs: Streamer.bot avec le WebSocket activé, un webhook Discord
links:
  - label: Ouvrir l'interface
    url: https://sorylokan.github.io/WEBWUI-Web_Interface/
  - label: Importer dans Streamer.bot
    url: "#installer"
---

L'action *Basic Webhook* de Streamer.bot n'envoie que du texte brut. Je voulais des annonces qui ressemblent à mon stream, pas à un bot générique. WEB•UI est mon alternative aux bots comme MEE6, Streamcord ou Pingcord, et elle se compose de deux parties :

- une interface web où tu composes l'embed avec un aperçu en direct, façon Discord ;
- une action Streamer.bot avec un script C# qui envoie ou modifie le message via ton webhook.

L'interface enregistre l'embed sous forme de payload JSON dans une variable globale de Streamer.bot. Tu le conçois une fois, et tu le réutilises dans autant d'actions que tu veux.

<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/HmIqm_GuOG0" title="Tutoriel vidéo WEB•UI (en anglais)" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>

## Ce que ça fait

- Un aperçu en direct pendant que tu édites, fidèle à ce que Discord affichera.
- L'enregistrement direct dans les variables globales de Streamer.bot, via WebSocket.
- Des variables dans n'importe quel texte : `%monArgument%` pour les arguments d'action, `~maVariableGlobale~` pour les globales.
- L'import et l'export en JSON, pour sauvegarder ou partager un embed.
- Le test d'un webhook depuis le navigateur, sans passer par Streamer.bot.

Idéal pour : les annonces de début et de fin de stream, les follows, subs et raids, les changements de jeu, ou les annonces d'événements sur un serveur communautaire.

## Comment ça marche

L'interface a deux panneaux. À gauche, tu règles le webhook, le message et les embeds avec leurs champs. À droite, tu vois l'aperçu Discord, le JSON généré, et les boutons pour le copier, l'exporter ou l'importer.

Quand tu enregistres, WEB•UI écrit le payload dans la variable globale `WEBWUI_WebhookPayload`. Tu peux la renommer.

Pour l'envoyer, ajoute **Core → C# → Execute C# Method** à n'importe quelle action, choisis le groupe de méthodes `[WEB•UI] > Mode`, puis :

- `SendOnly` pour envoyer le message ;
- `EditMode` pour modifier un message déjà posté.

| Variable | Contenu | Type |
| --- | --- | --- |
| `WEBWUI_WebhookPayload` | Le payload complet, en JSON | Globale |
| `WEBWUI_WebhookURL` | Une URL de webhook qui remplace celle du payload | Argument |

Les variables comme `%user%` ou `~followers~` sont remplies par Streamer.bot au moment de l'envoi, pas dans l'aperçu.

## Installer

1. Récupère l'import : télécharge [WEBWUI-import.sb](https://github.com/Sorylokan/WEBWUI-Web_Interface/blob/main/Script/WEBWUI-import.sb), ou copie la chaîne d'import ci-dessous.
2. Glisse le fichier dans Streamer.bot, ou colle la chaîne dans **Import**.
3. Ouvre l'interface, compose un message et enregistre-le.
4. Appelle l'action depuis n'importe quel déclencheur.

{% include copy.html src="/assets/sb/webui.txt" label="Copier la chaîne d'import" %}

Pour enregistrer depuis l'interface, il te faut Streamer.bot lancé avec son serveur WebSocket activé, une URL de webhook Discord et un navigateur récent. Pour envoyer, Streamer.bot a seulement besoin d'un payload enregistré et d'une action avec un déclencheur.

Le script C# est [sur GitHub](https://github.com/Sorylokan/WEBWUI-Web_Interface/blob/main/Script/WEBWUI-Sender.cs) si tu veux le lire.

## La suite

Une version bureau qui fonctionne entièrement hors ligne, sans navigateur.

Bloqué ? Demande-moi sur le Discord de Streamer.bot.
{: .note}
