---
# ============================================================
#  Modèle de page projet. Copie ce fichier dans _work/<projet>/index.md
#  (les fichiers qui commencent par _ ne sont jamais publiés).
#  Seuls title, project, category et permalink sont obligatoires.
# ============================================================

title: Mon projet                 # Nom affiché partout
project: mon-projet               # Identifiant court, le même sur toutes les pages du projet
permalink: /work/mon-projet/      # Adresse de la page
category: streamerbot             # Une des catégories de _data/categories.yml
num: 8                            # Numéro de catalogue (« № 08 ») : sert aussi à l'ordre, le plus grand en premier

tagline: Une phrase qui dit ce que ça fait.   # Sous le titre, et sur les cartes
subtitle: Nom long ou précision               # Petite ligne au-dessus du titre (optionnel)
icon: /assets/img/mon-projet/icon.svg         # Logo (optionnel) ; sinon `mark`, sinon l'initiale
mark: M                                       # Lettres à afficher sans logo (optionnel)

version: 1.0.0                    # Encadré « Details » à droite (optionnel)
updated: 2026-12-07
needs: Streamer.bot 0.2.x

links:                            # Boutons sous le titre : le premier est mis en avant
  - label: Download
    url: https://github.com/...
  - label: Docs
    url: /work/mon-projet/docs/
---

Le texte de la page, en markdown normal.

## Une section

Les titres `##` apparaissent dans le sommaire « On this page » (à partir de 3).

Un encadré : écris le paragraphe, puis `{: .note}` juste en dessous.
Variantes : `.note`, `.success`, `.warning`, `.danger`.
{: .note}

Un bouton qui copie une longue chaîne (import Streamer.bot) : mets la chaîne
dans assets/sb/mon-projet.txt puis :

{% raw %}{% include copy.html src="/assets/sb/mon-projet.txt" label="Copy the import string" %}{% endraw %}

<!--
  Traduction française (facultative) : un fichier index.fr.md à côté, avec seulement
  ce qui change d'une langue à l'autre :
    title: Mon projet
    project: mon-projet
    lang: fr
    permalink: /fr/work/mon-projet/
    tagline: …
    subtitle: …            (si l'anglais en a un)
    needs: …               (facultatif, sinon celui de l'anglais)
    links: …               (boutons traduits)
  Numéro, catégorie, logo, version et date sont repris de la page anglaise.
  Le bouton EN / FR apparaît tout seul. Une sous-page se traduit pareil
  (docs.fr.md avec le même `tab` que l'anglais, et lang: fr).
-->

<!--
  Sous-pages (docs, changelog…) : un autre fichier dans le même dossier, avec seulement :
    title: Mon projet docs
    project: mon-projet
    tab: Docs           # nom de l'onglet
    tab_order: 1        # ordre des onglets
    permalink: /work/mon-projet/docs/
-->
