# Routage client et changement de page

Initialisez le routage avec les quatre fonctions obligatoires. Après avoir configuré les comportements optionnels, appelez `mount(main)` pour lier le conteneur principal et commencer à intercepter les liens internes.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Les quatre fonctions obligatoires

- `routeParse(pathname, hash)` renvoie `[lang, out, hash, canonicalPath?]`, correspondant respectivement à la langue, à l'identifiant de la page, à l'ancre et au chemin canonique.
- `pageLoad(lang, out, signal)` récupère les données de la page et renvoie `[RT_OK, page_li, side_li?]`. Si la page n'est pas trouvée, il renvoie `[RT_NOT_FOUND, page_li]` ; en cas d'échec réseau, il renvoie `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` charge le module de vue, où `is_nf` indique s'il s'agit d'une page 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monte la vue et peut renvoyer la fonction de désinstallation de la page actuelle.

## Comportements optionnels

- `setKeepScroll(['ui/index'])` spécifie, par identifiant de page, la liste des positions de défilement à mémoriser. Lors de la sortie, la position est sauvegardée en fonction du chemin et des paramètres de requête ; pour les liens classiques, elle est restaurée immédiatement après le montage de la vue au retour. Pour les liens avec ancre, la priorité est donnée au positionnement sur la cible ; les actions « avancer » et « revenir » du navigateur restaurent également la position au moment de la sortie.
- `setSkip(prefix_li)` définit les préfixes de chemin à ignorer. `setHashRoute(true)` sert au routage par ancre hors ligne. `setCache(false)` et `setPrefetch(false)` désactivent respectivement la mise en cache des pages et le préchargement au survol.
- `setOnStart(fn)` exécute `fn(url)` avant la requête et peut renvoyer une fonction indiquant d'interrompre le chargement. `setInitialCleanup(fn)` fournit la logique de désinstallation de la page initiale.
- `setOnSwap(fn)` exécute `fn(page_li, side_li, route_li, is_nf, signal)` avant le remplacement de la vue. `setOnDone(fn)` exécute `fn(url, canonicalPath, hash, is_nf)` une fois l'opération terminée. `setOnError(fn)` reçoit `fn(url, err)`.

## Opérations sur les pages

`go(url, force?)` lance la navigation, `curState()` lit la position actuelle, et `cacheClear()` vide le cache. Lors de la sortie de l'application, appelez `unmount()` pour interrompre les requêtes en cours, supprimer les écouteurs et désinstaller la page actuelle.
