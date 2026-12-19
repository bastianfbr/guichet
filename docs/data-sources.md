# Sources de données

Vérifié le **19 décembre 2026** avec `curl` et un navigateur. Rien ici n’est
une API contractuelle : tout peut changer.

## Allociné

- Page : `https://www.allocine.fr/film/fichefilm-<ID>/box-office/` (200, HTML,
  `cache-control: max-age=3600`).
- Tableau « Box Office France » : en-têtes `Semaine | Entrées | Cumul`, ordre
  chronologique. Semaines au format `05 au 12 juin 2019`. Les dernières lignes
  peuvent valoir `0` entrée (cumul `0` possible aussi) : le cumul final est le
  maximum de la colonne.
- Tableau « Box Office US » : `Semaine | Recettes | Cumul`. Ses cellules
  portent aussi `data-heading="Entrées"` : seuls les `<th>` distinguent les deux.
- Séparateur de milliers observé : espace ordinaire (U+0020).
- Identifiants : 6 chiffres, ou 10 (`1000008860`).
- Film sans box-office (pas encore sorti) : **301** vers
  `/film/fichefilm_gen_cfilm=<ID>.html`. Identifiant inconnu : 404.
- `robots.txt` interdit `/rechercher/` ; `/film/…/box-office/` n’est pas exclu.
- Chiffres fournis par CBO.

## Wikidata

- `P6127` : identifiant Letterboxd (le slug). `P1265` : identifiant AlloCiné.
  `P4947` : identifiant TMDB d’un film (confirmé sur `parasite-2019` → 496243).
- Endpoint retenu : `https://www.wikidata.org/w/api.php` avec
  `action=query&generator=search&gsrsearch=haswbstatement:P6127=<slug>|P4947=<tmdb>`
  et `prop=revisions&rvprop=content&rvslots=main` : une seule requête,
  0,2 à 0,8 s, jusqu’à ~46 ko compressés ; CORS `*` avec `origin=*`.
- Écarté : SPARQL (`query.wikidata.org`), une requête aussi mais 5 à 13 s
  mesurées, et « upstream request timeout » sur un film absent.
- Le slug de Wikidata peut être un ancien alias (`beating-hearts-2024` pour
  `lamour-ouf`) : le repli TMDB le rattrape.

### Couverture mesurée

31 films récents (2024-2025), français et internationaux, choisis avant
d’interroger Wikidata :

| Résolution                   | Films avec identifiant AlloCiné |
| ---------------------------- | ------------------------------- |
| slug Letterboxd seul (P6127) | 26 / 31 (84 %)                  |
| avec repli TMDB (P4947)      | 29 / 31 (94 %)                  |

Manquants : `en-fanfare`, `the-stranger-2025`. L’échantillon est petit et
penche vers des films connus : la couverture réelle est sans doute plus basse
pour les films confidentiels et les sorties de la semaine.

## Letterboxd (fiche film)

- La page applique `visibility: hidden` à `:not(:defined)`, donc à tout élément
  personnalisé : l’hôte du badge force `visibility: visible !important`.
- Affiche : `#js-poster-col div.film-poster` (230 × 345), dans une
  `section.poster-list` positionnée, avec `z-index: 0`.
- Slug : l’URL `/film/<slug>/` ; repli `og:url`.
- TMDB : `body[data-tmdb-type="movie"][data-tmdb-id]` ; repli lien
  `themoviedb.org/movie/<id>`.
- Pas de navigation sans rechargement observée (ni Turbo, ni htmx).
- Les navigateurs automatisés reçoivent un défi Cloudflare « Security check »
  après le chargement : le rendu sur la vraie page se vérifie à la main.
