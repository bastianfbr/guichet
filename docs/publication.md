# Publier

## Releases

Une fois, par le propriétaire du dépôt :
`sh scripts/github-setup.sh --enable-releases` (autorise GitHub Actions à
ouvrir des PR et pose la variable `RELEASES_ENABLED`). Ensuite, release-please
tient une PR de release à jour ; la fusionner crée le tag, la release GitHub et
l’archive `guichet-<version>.zip`.

Avant de fusionner la PR de release, ouvrez-la et approuvez ses workflows :
GitHub les retient parce qu’elle vient de GitHub Actions. À refaire après
chaque mise à jour de la PR.

## Chrome Web Store (désactivé)

L’étape de publication de `release.yml` reste ignorée tant que les secrets
n’existent pas. Pour l’activer :

1. créer un compte développeur Chrome Web Store et publier une première
   version à la main (fiche : `store/fiche.md`) ;
2. créer des identifiants OAuth pour l’API du store ;
3. ajouter les secrets `CWS_CLIENT_ID`, `CWS_CLIENT_SECRET`,
   `CWS_REFRESH_TOKEN`, `CWS_PUBLISHER_ID` et `CWS_EXTENSION_ID`.
