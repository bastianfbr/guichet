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

**Justification de l’accès à l’hôte** (un seul champ dans le formulaire) :

- `https://letterboxd.com/film/*` : lire le _slug_ et l’identifiant TMDB du film sur sa fiche, puis y afficher le badge et le panneau des entrées.
- `https://www.wikidata.org/w/api.php*` : trouver l’identifiant Allociné du film à partir de ces deux valeurs.
- `https://www.allocine.fr/film/*` : lire la page box-office du film pour en extraire la 1re semaine, le cumul et le détail par semaine.

## Cases du formulaire CWS

- **Code distant** : non.
- **Consommation des données** : cocher « Historique Web » et « Contenu du site Web ». Le film consulté est lu sur la page, transmis à Wikidata et Allociné et mis en cache sur l’appareil ; l’éditeur ne reçoit rien.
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
