---
title: "DscrdWWE: Resurgence"
project: dscrdwwe-resurgence
lang: fr
permalink: /fr/work/dscrdwwe-resurgence/
subtitle: Discord Webhook With Embed
tagline: Des embeds Discord enrichis envoyés depuis Streamer.bot, modifiés en direct pendant le stream. Remplacé par WEB•UI.
links:
  - label: Voir WEB•UI à la place
    url: /fr/work/webui/
---

DscrdWWE: Resurgence continue sa vie dans [WEB•UI](/fr/work/webui/) : même idée, une architecture plus propre, et une interface web pour composer tes embeds. Pour une nouvelle installation, pars de là.
{: .danger}

*Discord Webhook With Embed*, DscrdWWE pour faire court, envoie des messages enrichis sur Discord via un webhook, directement depuis Streamer.bot. Chaque partie de l'embed se règle par arguments : contenu, titre, description, liens, images, couleurs. Toutes les variables Streamer.bot fonctionnent dedans.

Son atout, c'est la modification en direct : le message peut se mettre à jour tout seul pendant que tu streames, et ta communauté suit en temps réel.

## L'installer

1. Importe DscrdWWE dans Streamer.bot.

   ![La fenêtre d'import de Streamer.bot, avec le fichier DscrdWWE glissé sur le champ Import String](/assets/img/dscrdwwe/step-1.png)

2. Fais un clic droit sur l'action modèle et choisis **Duplicate**. Garde l'original comme référence, et lis l'action Important Notes juste à côté.

   ![Menu du clic droit sur l'action modèle DscrdWWE dans Streamer.bot, avec Duplicate en surbrillance](/assets/img/dscrdwwe/step-2.png)

3. Ajoute le déclencheur que tu veux, par exemple Twitch › Channel › Stream Online, ou le déclencheur Timed Actions pour les mises à jour en direct. Tu peux aussi la lancer depuis une autre action avec **Run Action**.

   ![Ajout des déclencheurs Stream Online et Timed Actions depuis le menu des déclencheurs de Streamer.bot](/assets/img/dscrdwwe/step-3.png)

4. Autre façon de gérer le minuteur de mise à jour : l'activer quand le stream démarre et le désactiver quand il s'arrête.

   ![Une action qui active le minuteur de mise à jour sur Stream Online et le désactive sur Stream Offline](/assets/img/dscrdwwe/step-4.png)

Règle ensuite les arguments de ta copie pour façonner le message.

## Historique

### Bêta 1.8 — 24 oct. 2024

Première version publique. Code et logs plus propres, mises à jour de l'embed en direct, un bouton d'appel à l'action (pour la déco) et un script pour supprimer le webhook.

### Bêta 1.3 — 10 oct. 2024

Partagée sur demande uniquement. Le code a été réécrit pour tourner entièrement dans Streamer.bot, sans le fichier `.json` externe sur ton ordinateur. Ajout d'options d'embed avancées, de la récupération de l'ID du message et de logs plus clairs.

### Avant ça

DiscordWWE 2.5 et 2.3 (août 2024) ont ajouté la prise en charge de certaines variables Streamer.bot. Tout a commencé le 25 août 2024 avec *DiscordWebhookWithEmbed* 1.0.
