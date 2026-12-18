# Routeur JSON incrémental côté client basé sur un protocole de tableau pur

Intercepte les liens internes de même origine et permet la navigation sans rafraîchissement en chargeant des données sous forme de tableau pur. Prend en charge l'annulation de requêtes simultanées, la mise en cache mémoire, la précharge au survol, la mémorisation de la position de défilement, l'affichage du 404 sur place et les hooks de progression du chargement.

## Exemples d'utilisation

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## Paramètres et exports

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})` : initialise le routeur et renvoie `[go, curState, cacheClear, unmount]`
- Options configurables : `main` (conteneur principal ou sélecteur, par défaut `main.SiteMain`), `skip_li` (préfixe à ignorer), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Codes d'état : `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indices du tuple de routage : `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indices du tuple retourné : `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
