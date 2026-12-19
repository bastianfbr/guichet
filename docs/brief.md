# Guichet : le box-office France sur Letterboxd

## Le produit

Sur `https://letterboxd.com/film/*`, un badge apparaît en bas à gauche de
l'affiche : drapeau tricolore et cumul d'entrées (`1 204 910`). Sous
l'affiche, un bloc reste affiché en permanence, sans survol ni clic (D-012) :

- titre « BOX-OFFICE FRANCE » ;
- « 1re semaine » : entrées de la première semaine ;
- « Cumul » : entrées cumulées ;
- mention « entrées en salles » ;
- bouton « Détail par semaine → » qui ouvre une boîte de dialogue (D-013) ;
- « Source : Allociné (CBO) ».

La boîte de dialogue montre le cumul, les entrées semaine par semaine en
barres (la 1re en bleu, défilement si l’exploitation est longue) et un bouton
« Voir sur Allociné » vers la page box-office du film (nouvel onglet,
`rel="noopener noreferrer"`). Croix, Échap ou clic sur le fond la ferment.

Sans donnée (film non sorti en salles, introuvable, erreur réseau), **rien ne
s'affiche**. La popup contient un interrupteur « Activer l'extension », un
bouton « Vider le cache », la source et un lien vers le dépôt.

## Maquette

[design/variante-d.png](design/variante-d.png). Les valeurs (couleurs, tailles)
vivent dans `src/ui/tokens.css`. La maquette n'affiche pas la ligne de source :
elle est tout de même demandée ci-dessus, et fait foi.

| Élément | Mesures                                                                                              |
| ------- | ---------------------------------------------------------------------------------------------------- |
| Badge   | hauteur 30, rayon 15, padding 12, bordure 1, texte 12/700, drapeau 12×12, à 10 px du coin bas gauche |
| Bloc    | largeur de l'affiche, 14 px d'espace, padding 14, rayon 8, ombre `0 10px 28px`                       |
| Texte   | titre 11/700 majuscules, libellés 12, valeurs 18/700, note 11, lien 12/600                           |

## Accessibilité

Bloc `<section aria-labelledby>`, badge masqué aux lecteurs d'écran (le bloc
dit la même chose), lien cliquable sur au moins 44 px, contrastes d'au moins
4,5:1.

## Hors périmètre de la v1

Autres navigateurs, choix du placement, statistiques, télémétrie.

Guichet n'est affilié ni à Letterboxd ni à Allociné. Les données appartiennent
à leurs détenteurs ; usage personnel.
