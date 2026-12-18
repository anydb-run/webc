# Interception sans rafraîchissement des liens internes et ouverture des liens externes dans un nouvel onglet

Outil JS pur côté navigateur pour le classement des liens et l'interception des clics : les liens HTML internes sont repris sans rafraîchissement par le routeur ou PJAX, et les liens externes sont automatiquement ouverts dans un nouvel onglet (Web uniquement).

## Exemples d'utilisation

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Interfaces exportées

- `selfLink(a, e, skip_li)` : pour un lien HTML interne, empêche la navigation par défaut et renvoie `[url, same_doc, hash]` (pour un lien externe, ajoute automatiquement `target="_blank"` et `rel="noopener noreferrer"` et renvoie `null`)
- `linkBind(root, onNav, skip_li)` : délégue les événements `click` sur un conteneur, le rappel a la signature `(url, same_doc, hash, link)` et renvoie une fonction de désabonnement
- `DEFAULT_SKIP_LI` : liste par défaut des préfixes de ressources statiques à ignorer (`/static/`, `/ls/`, `/font/`, etc.)
