# Politique de confidentialité

_19 décembre 2026._

L’éditeur de Guichet ne reçoit et ne vend aucune donnée. Pas de compte, pas de
statistiques, pas de télémétrie, pas de code distant.

Pour afficher les chiffres, Guichet traite une information sur votre
navigation : quel film vous consultez sur Letterboxd. Elle est transmise à
Wikidata et à Allociné, et mise en cache sur votre appareil, comme décrit
ci-dessous. Elle ne sert à rien d’autre.

L’usage de ces informations respecte le règlement du Chrome Web Store sur les
données des utilisateurs, y compris ses exigences d’usage limité (_Limited
Use_).

## Ce qui quitte votre navigateur

Uniquement quand vous ouvrez la fiche d’un film sur Letterboxd :

| Destinataire | Ce qui est envoyé                         |
| ------------ | ----------------------------------------- |
| Wikidata     | le _slug_ du film et son identifiant TMDB |
| Allociné     | l’identifiant Allociné du film            |

Ces requêtes partent sans cookie, sans adresse de page d’origine et sans
en-tête ajouté. Comme toute requête web, elles révèlent à ces sites votre
adresse IP et les informations techniques habituelles de votre navigateur ;
leurs propres politiques s’appliquent.

## Ce qui reste sur votre appareil

`chrome.storage.local` contient le réglage « Activer l’extension » et le cache
des correspondances et des chiffres. Une entrée est réutilisée pendant 6 heures
à 30 jours selon le cas, puis redemandée ; elle reste sur l’appareil tant
qu’elle n’est pas remplacée. Le bouton « Vider le cache » efface les films ;
désinstaller l’extension efface tout.

## Permissions

- `storage` : le cache et le réglage ;
- `https://www.allocine.fr/film/*` : lire la page box-office ;
- `https://www.wikidata.org/w/api.php*` : trouver le film ;
- script sur `https://letterboxd.com/film/*` : afficher le badge.

## Contact

Ouvrez une [issue](https://github.com/bastianfbr/guichet/issues).
