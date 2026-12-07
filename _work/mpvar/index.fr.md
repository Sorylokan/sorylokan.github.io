---
title: MPVar
project: mpvar
lang: fr
permalink: /fr/work/mpvar/
subtitle: Media Player Variables
tagline: Récupère le morceau en cours dans VLC ou Foobar2000 et le range dans les variables globales de Streamer.bot.
needs: Streamer.bot, VLC ou Foobar2000
links:
  - label: Récupérer sur Discord
    url: https://discord.com/channels/834650675224248362/1283489841836720128/1296993405087514645
---

MPVar lit ce qui passe dans ton lecteur multimédia (titre, artiste, pochette) et le range dans les variables globales de Streamer.bot. À partir de là, tu peux afficher le morceau à l'écran, l'annoncer dans le chat, ou déclencher ce que tu veux quand la musique change.

Le projet a commencé sous le nom de VLC-TV, qui ne marchait qu'avec VLC. MPVar prend aussi en charge Foobar2000, et il est pensé pour accueillir d'autres lecteurs plus tard.

<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/uNSTX2XXsms" title="Démo de MPVar (ancienne version, toujours valable)" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>

## L'installer

1. Importe MPVar dans Streamer.bot. La dernière version et les captures sont [sur le Discord de Streamer.bot](https://discord.com/channels/834650675224248362/1283489841836720128/1296993405087514645).
2. En haut des sous-actions, ouvre le dossier **Settings**.
3. Mets `%MPVar_Player%` à `VLC` ou à `Foobar`, puis renseigne les infos de connexion ci-dessous.

### VLC

Donne à MPVar l'adresse IP, le port et le mot de passe de l'interface web de VLC. Pour activer cette interface :

1. Dans VLC, fais **Ctrl + P** (Outils › Préférences).
2. En bas à gauche, sous **Afficher les paramètres**, choisis **Tous**.
3. Va dans **Interface › Interfaces principales › Lua**.
4. Choisis un mot de passe et un port, et note-les.
5. Enregistre et redémarre VLC.

Plus de détails dans [ce guide sur l'interface web de VLC](https://github.com/azrafe7/vlc4youtube/blob/master/instructions/how-to-enable-vlc-web-interface.md) (en anglais).

### Foobar2000

Pas besoin de mot de passe, mais Foobar a besoin d'un plugin et du modèle MPVar :

1. Installe le composant [foo_httpcontrol](https://bitbucket.org/oblikoamorale/foo_httpcontrol/downloads/) (`foo_httpcontrol_0_97_28.fb2k-component`). Son readme contient des astuces utiles.
2. Télécharge le modèle MPVar et ouvre son readme dans ton navigateur.
3. Va sur `http://<ton IP>:<ton port>/MPVar/`. Si tu vois la page MPVar, c'est bon.

Le pas à pas avec captures est [sur Discord](https://discord.com/channels/834650675224248362/1283489841836720128/1297019143056396319).

## Historique

### 1.3 — 19 oct. 2024

VLC-TV devient MPVar : prise en charge de Foobar2000, réglages en arguments, de la place pour d'autres lecteurs, et des logs plus clairs. Herobrine retiré.

### VLC-TV 3 — 12 févr. 2024

Les trois actions fusionnées en une seule, et les noms de variables harmonisés avec le préfixe `VLC-TV_`.
