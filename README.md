<p align="center">
  <img src="docs/assets/cover.png" alt="Guichet : le box-office France sur Letterboxd" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/bastianfbr/guichet/actions/workflows/ci.yml"><img src="https://github.com/bastianfbr/guichet/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/bastianfbr/guichet/releases/latest"><img src="https://img.shields.io/github/v/release/bastianfbr/guichet?label=version" alt="Dernière version" /></a>
  <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white" alt="Chrome, Manifest V3" />
</p>

**Combien d’entrées ce film a-t-il fait en France ?** Guichet répond sur sa
fiche Letterboxd : le cumul sur l’affiche, la 1re semaine juste en dessous, et
le détail semaine par semaine en un clic.

## Aperçu

<p align="center">
  <img src="docs/assets/states.png" alt="Le badge sur l’affiche et, dessous, le bloc avec la 1re semaine et le cumul" width="80%" />
</p>

<p align="center">
  <img src="docs/assets/detail.png" alt="La boîte de dialogue : les entrées semaine par semaine en barres et le bouton vers Allociné" width="80%" />
</p>

<p align="center"><sub>Film et chiffres inventés.</sub></p>

- **Discret** : un badge sur l’affiche et un petit bloc dessous, sans rien recouvrir.
- **Silencieux** : sans donnée (film non sorti, inconnu, hors ligne), rien ne
  s’affiche.
- **Sobre** : aucun compte, aucune statistique, deux permissions de site.
- **Accessible** : utilisable au clavier, fermeture par Échap.

## Installer

Guichet n’est pas encore sur le Chrome Web Store.

1. Téléchargez `guichet-<version>.zip` depuis la
   [dernière release](https://github.com/bastianfbr/guichet/releases/latest)
   (0.2.1 au minimum) et décompressez-le.
2. Ouvrez `chrome://extensions` et activez le **Mode développeur**.
3. **Charger l’extension non empaquetée** → choisissez le dossier décompressé.
4. Ouvrez une fiche, par exemple
   [Parasite](https://letterboxd.com/film/parasite-2019/).

<details>
<summary>Depuis les sources</summary>

```sh
corepack enable
pnpm install
pnpm build   # puis chargez le dossier .output/chrome-mv3
```

</details>

## Comment ça marche

```mermaid
flowchart LR
  A[Fiche Letterboxd] -->|slug, id TMDB| B[Wikidata]
  B -->|id Allociné| C[Page box-office Allociné]
  C -->|chiffres, mis en cache| D[Badge sur l’affiche]
```

Une requête Allociné au maximum par film et par visite, sans cookie. La
couverture de Wikidata est incomplète : sur 31 films récents, 29 ont été trouvés
([détail](docs/data-sources.md)).

## Développer

```sh
pnpm dev       # extension avec rechargement
pnpm preview   # badge et bloc avec des données factices
pnpm visuals   # régénère les images de cette page
pnpm check     # toutes les vérifications
```

Node ≥ 22. Le dépôt est pensé pour le travail à plusieurs agents : les règles
sont dans [AGENTS.md](AGENTS.md).

| Document                            | Contenu                                 |
| ----------------------------------- | --------------------------------------- |
| [Cahier des charges](docs/brief.md) | le produit attendu                      |
| [Décisions](docs/decisions.md)      | les choix et leurs raisons (en anglais) |
| [Confidentialité](docs/privacy.md)  | ce qui quitte le navigateur             |
| [Test manuel](docs/smoke-test.md)   | la vérification dans Chrome             |
| [Publication](docs/publication.md)  | releases et Chrome Web Store            |

---

<sub>Projet indépendant, **non affilié** à Letterboxd ni à Allociné. Les données
appartiennent à leurs détenteurs (source : Allociné, chiffres CBO). Usage
personnel.</sub>
