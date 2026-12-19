# Guichet

**Le box-office France sur Letterboxd.** Une extension Chrome qui affiche, sur
la fiche d’un film, ses entrées en salles en France : 1re semaine et cumul.

![Le badge et son infobulle sur une page factice](store/capture-1280x800.png)

> Projet indépendant, **non affilié** à Letterboxd ni à Allociné. Les données
> appartiennent à leurs détenteurs (source : Allociné, chiffres CBO). Usage
> personnel.

## Installer

Pas encore sur le Chrome Web Store.

```sh
corepack enable
pnpm install
pnpm build
```

Puis dans Chrome : `chrome://extensions` → « Mode développeur » → « Charger
l’extension non empaquetée » → dossier `.output/chrome-mv3`. Ouvrez ensuite une
fiche, par exemple `https://letterboxd.com/film/parasite-2019/`.

## Comment ça marche

1. La page donne le _slug_ du film (et son identifiant TMDB).
2. Wikidata donne l’identifiant Allociné correspondant.
3. La page box-office d’Allociné donne les chiffres, gardés en cache.

Sans donnée (film non sorti en salles, inconnu de Wikidata, hors ligne), rien
n’apparaît. La couverture de Wikidata est incomplète
([mesure](docs/data-sources.md)).

## Développer

```sh
pnpm dev       # extension avec rechargement
pnpm preview   # badge et infobulle avec des données factices
pnpm check     # toutes les vérifications
```

Node ≥ 22. Les règles du dépôt sont dans [AGENTS.md](AGENTS.md).

## Documentation

- [Cahier des charges](docs/brief.md)
- [Confidentialité](docs/privacy.md)
- [Test manuel](docs/smoke-test.md)
- [Décisions](docs/decisions.md) (en anglais)
- [Publication](docs/publication.md)
