---
title: Docs WEB•UI
project: webui
tab: Docs
lang: fr
permalink: /fr/work/webui/docs/
---

## Variables globales

WEB•UI et Streamer.bot communiquent par deux variables globales :

| Variable | Contenu | Obligatoire |
| --- | --- | --- |
| `WEBWUI_WebhookPayload` | Le payload JSON complet du message | Oui |
| `WEBWUI_WebhookURL` | L'URL du webhook Discord, réglée dans l'interface ou en argument | Non, voir ci-dessous |

Si tu laisses l'URL du webhook vide dans l'interface, définis `WEBWUI_WebhookURL` comme argument dans Streamer.bot avant l'étape d'envoi.

### Charger un payload depuis une autre variable

Pour modifier un payload que tu as rangé sous ton propre nom, par exemple `MyCustomPayload` :

1. Dans Streamer.bot, ajoute une sous-action **Global Variable Get**.
2. Mets **Variable Name** à `MyCustomPayload`.
3. Mets **Destination Variable** à `WEBWUI_WebhookPayload`.

L'interface le récupère alors comme n'importe quel autre payload :

```text
Déclencheur → Global Variable Get (MyCustomPayload → WEBWUI_WebhookPayload) → Exécuter l'action
```

## Variables Streamer.bot

Toutes les variables Streamer.bot fonctionnent dans un payload :

- `%argument%` pour les arguments transmis par le déclencheur ou une sous-action ;
- `~variableGlobale~` pour les variables globales, qui persistent d'une session à l'autre.

```text
Titre :       %user% vient de s'abonner !
Description : Bienvenue dans la communauté de ~streamerName~ !
Image :       %userProfileImage%
```

Trois choses à garder en tête :

1. Chaque variable doit exister avant l'envoi du message.
2. L'action a besoin d'un déclencheur qui remplit vraiment ces variables.
3. **Test webhook** dans l'interface envoie le texte tel quel : il ne remplace pas les variables Streamer.bot.

Plus de détails dans la doc de Streamer.bot (en anglais) : [variables](https://docs.streamer.bot/guide/variables), [variables des déclencheurs](https://docs.streamer.bot/api/triggers), [variables des sous-actions](https://docs.streamer.bot/api/sub-actions).

## À propos de l'aperçu

L'aperçu utilise des valeurs factices pour l'expéditeur :

| Élément | Dans l'aperçu | Envoyé à Discord |
| --- | --- | --- |
| Nom | `WEB•UI - Announcement` | Ce que tu as saisi, ou le nom du webhook |
| Avatar | L'icône WEB•UI | Ce que tu as réglé, ou l'avatar du webhook |

Si tu ne règles ni l'un ni l'autre, Discord utilise le nom et l'avatar donnés au webhook dans les paramètres de ton serveur.

L'aperçu est proche de Discord, pas identique : couleurs, tailles de police, markdown et redimensionnement des images peuvent un peu différer. Vérifie le résultat dans un salon de test avant de t'y fier.

## Load config

**Load config** ramène dans l'interface un payload enregistré dans Streamer.bot.

Ça remplace tout ce que tu as ouvert : message, réglages du webhook, embeds, champs et images. Fais un **Export JSON** avant si tu veux garder ton travail en cours.
{: .warning}

1. Vérifie que le payload est enregistré dans une variable globale (`WEBWUI_WebhookPayload` par défaut).
2. Connecte l'interface à Streamer.bot via WebSocket.
3. Saisis le nom de la variable si ce n'est pas celui par défaut.
4. Clique sur **Load config** et confirme.

## Conseils

Une méthode qui évite les surprises : compose dans l'interface, enregistre dans Streamer.bot, envoie dans un salon de test avec de vraies variables, ajuste, puis passe sur ton vrai salon.

- Nomme les variables d'après leur contenu : `%subscriberName%`, pas `%var1%`.
- Garde un payload par type de message et réutilise-le, pour que toutes tes annonces se ressemblent.
- Limites de Discord : 4096 caractères par description d'embed, 10 embeds par message.
- Héberge tes images sur un service rapide : Discord les récupère au moment où le message est posté.

## Dépannage

| Problème | À vérifier |
| --- | --- |
| Les variables s'affichent telles quelles | Elles n'étaient pas définies quand l'action s'est lancée. |
| Rien n'est envoyé | La connexion WebSocket, la valeur de `WEBWUI_WebhookURL`, ou une variable invalide dans le payload. |
| Discord ne ressemble pas à l'aperçu | Normal pour les petits détails. Teste dans un vrai salon. |
| Load config ne fait rien | Le nom de la variable doit correspondre exactement, majuscules comprises. |
| Une image ne s'affiche pas dans l'aperçu | Elle est peut-être trop lourde, ou dans un format que l'aperçu ne lit pas. Essaie de l'envoyer. |
| Une image ne s'affiche pas sur Discord | L'URL doit être publique et accessible par Discord. |
