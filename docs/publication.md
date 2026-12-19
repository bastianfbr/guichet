# Publier

## Releases

1. Montez `version` dans `package.json` par une PR
   (`chore(release): 0.4.0`) et fusionnez-la.
2. Sur `main` à jour : `pnpm release`. Le script vérifie, construit, puis crée
   le tag et la release GitHub à votre nom ; `release.yml` y attache l’archive
   `guichet-<version>.zip`.

`CHANGELOG.md` s’arrête à la 0.3.0 : les notes sont ensuite sur la page des
releases.

## Chrome Web Store (désactivé)

L’étape de publication de `release.yml` reste ignorée tant que les secrets
n’existent pas. Pour l’activer :

1. créer un compte développeur Chrome Web Store et publier une première
   version à la main (fiche : `store/fiche.md`) ;
2. créer des identifiants OAuth pour l’API du store ;
3. ajouter les secrets `CWS_CLIENT_ID`, `CWS_CLIENT_SECRET`,
   `CWS_REFRESH_TOKEN`, `CWS_PUBLISHER_ID` et `CWS_EXTENSION_ID`.
