# Tiszta tömbalapú protokollon működő ügyféloldali JSON-incrementális útválasztó

Az azonos eredetű, oldalon belüli linkeket átfogja, és tiszta tömbadatok betöltésével frissítés nélküli oldallépést valósít meg. Támogatja a párhuzamos műveletek megszakítását, a memóriapuffot, az egérkurzor-érzékelés alapú előzetes betöltést, a görgetési pozíció megjegyzését, a 404-es hiba esetén történő helybeni váltást, valamint a betöltési előrehaladás figyelőfüggvényeit.

## Használati példa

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

## Paraméterek és exportált elemek

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicializálja az útválasztót, és visszaadja `[go, curState, cacheClear, unmount]`
- Opcionális konfigurációk: `main` (fő tartály vagy választó, alapértelmezés: `main.SiteMain`), `skip_li` (előtagok kihagyása), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Állapotkódok: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Útválasztási tuple-indexek: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Visszaadott tuple-indexek: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
