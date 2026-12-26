# Interception sans rafraîchissement des liens internes et ouverture des liens externes dans un nouvel onglet

Outil de classification des liens et d'interception des clics, écrit en JS pur pour le navigateur. Les liens HTML de même origine sont pris en charge par le routeur, les liens externes s'ouvrent automatiquement dans une nouvelle fenêtre (uniquement côté Web).

## Points clés d'intégration

Si le conteneur contient plusieurs liens dynamiques, liez `linkBind(root, onNav)` une seule fois. `onNav` reçoit l'adresse cible, un indicateur de même page, le point d'ancrage et le lien original. Les pages déjà reprises par le [routeur](https://webc.site/zh/ui/router) ne nécessitent pas de liaison supplémentaire. Exécutez la fonction de déliaison retournée lors du démontage du conteneur.

## Exemples d'utilisation

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Interfaces exportées

- `selfLink(a, e, skip_li?, local?)` : empêche la navigation par défaut pour les liens HTML de même origine et renvoie `[url, same_doc, hash]` (les liens externes reçoivent automatiquement `target="_blank"` et `rel="noopener noreferrer"` et renvoient `null`)
- `linkBind(root, onNav, skip_li?, local?)` : intercepte les événements `click` sur le conteneur. La signature du rappel est `(url, same_doc, hash, link)` et renvoie une fonction de désinstallation.
- `DEFAULT_SKIP_LI` : liste par défaut des préfixes de ressources statiques à ignorer (`/static/`, `/ls/`, `/font/`, etc.)
- `local` est `false` par défaut. Transmettre `true` lors de l'aperçu de fichiers locaux permet d'intercepter les liens vers le chemin racine et les points d'ancrage du même protocole.
