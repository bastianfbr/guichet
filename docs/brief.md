# Guichet : le box-office France sur Letterboxd

## Le produit

Sur `https://letterboxd.com/film/*`, un badge apparaît en bas à gauche de
l'affiche : drapeau tricolore et cumul d'entrées (`1 204 910`). Au survol, au
focus clavier ou au clic, une infobulle s'ouvre sous l'affiche :

- titre « BOX-OFFICE FRANCE » ;
- « 1re semaine » : entrées de la première semaine ;
- « Cumul » : entrées cumulées ;
- mention « entrées en salles » ;
- lien « Détail par semaine → » vers la page box-office du film sur Allociné
  (nouvel onglet, `rel="noopener noreferrer"`) ;
- « Source : Allociné (CBO) ».

Sans donnée (film non sorti en salles, introuvable, erreur réseau), **rien ne
s'affiche**. La popup contient un interrupteur « Activer l'extension », un
bouton « Vider le cache », la source et un lien vers le dépôt.

## Maquette

[design/variante-d.png](design/variante-d.png). Les valeurs (couleurs, tailles)
vivent dans `src/ui/tokens.css`. La maquette n'affiche pas la ligne de source :
elle est tout de même demandée ci-dessus, et fait foi.

| Élément   | Mesures                                                                                              |
| --------- | ---------------------------------------------------------------------------------------------------- |
| Badge     | hauteur 30, rayon 15, padding 12, bordure 1, texte 12/700, drapeau 12×12, à 10 px du coin bas gauche |
| Infobulle | largeur de l'affiche, 14 px dessous, padding 14, rayon 8, ombre `0 10px 28px`                        |
| Texte     | titre 11/700 majuscules, libellés 12, valeurs 18/700, note 11, lien 12/600                           |

## Accessibilité

Badge `<button aria-expanded aria-controls>`, infobulle `role="dialog"` non
modale fermée par Échap et clic extérieur, zone cliquable d'au moins 44 px,
contrastes d'au moins 4,5:1, `prefers-reduced-motion` respecté.

## Hors périmètre de la v1

Autres navigateurs, choix du placement, statistiques, télémétrie.

Guichet n'est affilié ni à Letterboxd ni à Allociné. Les données appartiennent
à leurs détenteurs ; usage personnel.
