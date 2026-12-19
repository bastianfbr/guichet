# Test manuel

Après `pnpm build`, chargez `.output/chrome-mv3` dans `chrome://extensions`.

## Quatre films types

| Fiche (`letterboxd.com/film/…`) | Attendu                                   |
| ------------------------------- | ----------------------------------------- |
| `parasite-2019/`                | badge ; cumul 1 884 582, 1re sem. 376 842 |
| `lamour-ouf/`                   | badge, trouvé par le repli TMDB           |
| `dune-part-two/`                | badge ; comparer avec la page Allociné    |
| une sortie de la semaine        | badge ; 1re semaine = cumul               |

## Sur la fiche

- [ ] Badge en bas à gauche de l’affiche, sans cacher les boutons de survol.
- [ ] Le bloc est affiché d’emblée sous les compteurs de l’affiche, et pousse
      la suite de la colonne sans rien recouvrir.
- [ ] « Détail par semaine » ouvre la boîte ; croix, Échap et clic sur le fond
      la ferment, sans rien déclencher sur la page.
- [ ] Clavier : Tab atteint le bouton ; le focus y revient à la fermeture.
- [ ] Longue exploitation (`parasite-2019/`) : le graphique défile.
- [ ] « Voir sur Allociné » ouvre la bonne page dans un nouvel onglet.

## Sans donnée

- [ ] `en-fanfare/` (absent de Wikidata) : rien sur la page.
- [ ] Un film pas encore sorti : rien sur la page.
- [ ] Hors ligne (DevTools → Network → Offline) sur un film jamais vu : rien,
      et aucune erreur visible.

## Popup

- [ ] Désactiver, recharger une fiche : pas de badge. Réactiver : il revient.
- [ ] « Vider le cache » affiche « Cache vidé. ».
- [ ] Dans les DevTools du service worker, une seule requête Allociné par film,
      aucune à la seconde visite.
