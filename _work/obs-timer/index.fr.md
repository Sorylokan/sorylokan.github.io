---
title: OBS Timer
project: obs-timer
lang: fr
permalink: /fr/work/obs-timer/
tagline: Un compte à rebours pour les scènes Starting Soon et BRB, lancé depuis n'importe quel déclencheur Streamer.bot.
needs: Streamer.bot, OBS avec une source texte
---

Un compte à rebours affiché dans OBS, pour les scènes Starting Soon et les pauses. Tu le lances depuis n'importe quel déclencheur Streamer.bot (une commande chat, une récompense de points de chaîne, un sub…) et tu choisis ce qui se passe à zéro : afficher un message, changer de scène, recommencer, ou continuer en temps négatif.

Tout se règle avec des arguments dans Streamer.bot, sans jamais toucher au script. L'apparence du minuteur, elle, se règle dans OBS.

Je l'ai construit en apprenant, donc tes retours sont les bienvenus.

## Arguments

| Argument | Rôle |
| --- | --- |
| `textSourceName` | La source texte (GDI+) d'OBS qui affiche le compte à rebours. |
| `timerStart` | Le point de départ, en `hh:mm:ss` ou `mm:ss`. |
| `timerOutcome` | Ce qui se passe à zéro : `message`, `scene`, `restart` ou `continue`. |
| `actionDetail` | Le message à afficher, ou la scène vers laquelle basculer. |

Les quatre issues :

- `message` affiche le texte de `actionDetail` dans la source.
- `scene` bascule vers la scène OBS nommée dans `actionDetail`.
- `restart` repart de `timerStart`.
- `continue` continue sous zéro : `-00:01`, `-00:02`…

Avec `continue`, le minuteur s'arrête tout seul à -2:00 pour ne pas tourner indéfiniment. Tu peux changer cette limite à la ligne 8 du script.
{: .warning}

## Exemples

**Un message à la fin.** `textSourceName` = `CountdownTimer`, `timerStart` = `02:30`, `timerOutcome` = `message`, `actionDetail` = `C'est parti !`. Décompte depuis 2:30, puis affiche « C'est parti ! ».

**Changer de scène.** `textSourceName` = `Timer`, `timerStart` = `05:00`, `timerOutcome` = `scene`, `actionDetail` = `LiveScene`. Décompte depuis 5:00, puis bascule sur LiveScene.

**En boucle.** `textSourceName` = `CountdownTimer`, `timerStart` = `01:00`, `timerOutcome` = `restart`. Décompte depuis 1:00 et recommence à zéro.

**Afficher le retard.** `textSourceName` = `CountdownTimer`, `timerStart` = `00:30`, `timerOutcome` = `continue`. Décompte depuis 30 secondes, puis passe en négatif pour montrer ton retard.

Dis-moi comment il se comporte sur ton stream, ou ce que tu y ajouterais, sur le Discord de Streamer.bot.
