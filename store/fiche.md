# Fiche Chrome Web Store

_Mise à jour : 19 décembre 2026._

À copier-coller dans le Chrome Web Store Developer Dashboard.

## Fiche

**Nom** : Guichet

**Résumé** (132 caractères max, identique à `extDescription`) :

Le box-office France (1re semaine et cumul) sur les fiches Letterboxd. Projet indépendant, non affilié.

**Catégorie** : Divertissement. **Langue** : français.

## Description

Combien d’entrées ce film a-t-il fait en France ? Guichet l’affiche sur sa fiche Letterboxd : un badge sur l’affiche donne le cumul ; dessous, la 1re semaine, le cumul et le détail semaine par semaine.

- Rien ne s’affiche quand il n’y a pas de donnée.
- Aucun compte, aucune statistique, aucun pistage.
- Les chiffres viennent d’Allociné (CBO) ; la correspondance, de Wikidata.

Guichet est un projet indépendant, non affilié à Letterboxd ni à Allociné. Les données appartiennent à leurs détenteurs. Usage personnel.

## Pratiques de confidentialité

**Objectif unique** :

Afficher le nombre d’entrées en France d’un film sur sa fiche Letterboxd.

**Justification de `storage`** :

Enregistrer sur l’appareil le réglage d’activation et le cache des correspondances entre films et des chiffres déjà consultés, réutilisé pendant 6 heures à 30 jours et effaçable par « Vider le cache ».

**Justification de l’accès à `https://www.wikidata.org/w/api.php*`** :

Trouver l’identifiant Allociné du film à partir de son _slug_ Letterboxd et de son identifiant TMDB.

**Justification de l’accès à `https://www.allocine.fr/film/*`** :

Lire la page box-office du film pour en extraire les entrées de la 1re semaine, le cumul et le détail par semaine.

**Justification du script de contenu sur `https://letterboxd.com/film/*`** :

Lire le _slug_ et l’identifiant TMDB du film sur sa fiche, puis y afficher le badge sur l’affiche et le panneau des entrées.

## Cases du formulaire CWS

- **Code distant** : non.
- **Collecte de données** : aucune case de type de données à cocher.
- **Attestations** à cocher : pas de vente ni de transfert de données à des tiers hors des cas autorisés ; pas d’usage sans rapport avec l’objectif unique ; pas d’usage pour évaluer la solvabilité ou accorder un prêt.
- **Politique de confidentialité** : https://github.com/bastianfbr/guichet/blob/main/docs/privacy.md

## Contact

**E-mail de contact** (à renseigner dans le dashboard) : `<VOTRE_EMAIL_DE_CONTACT>`

## Visuels

Régénérés par `pnpm visuals`, film et chiffres inventés.

- `capture-1280x800.png` : le badge et le panneau sur la fiche.
- `capture-detail-1280x800.png` : la boîte du détail par semaine.
- `promo-440x280.png` : petite vignette promotionnelle.
- Icône 128 px : `public/icon/128.png`.
