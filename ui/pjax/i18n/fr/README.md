# Redirection douce sans rafraîchissement des pages SSG et cycle de vie des îlots

Moteur PJAX progressif basé sur `ui/link` et Fetch + DOMParser (uniquement pour le Web) : récupère automatiquement le HTML cible du même domaine, synchronise les styles d'en-tête et les scripts de modules à la demande, désinstalle l'îlot de l'ancienne page et monte l'îlot de la nouvelle page.

## Exemples d'utilisation

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Interfaces exportées et constantes de configuration

- `pjaxInit(conf_li)` : prend en entrée des configurations sous forme de `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) et renvoie `[go, unmount]`
- `pjaxHook(key, mountFn)` : enregistre de manière idempotente, sur plusieurs points d'entrée de Bundle, le rappel de montage de l'îlot de page `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)` : déclenche programmatiquement une redirection interne sans rafraîchissement
