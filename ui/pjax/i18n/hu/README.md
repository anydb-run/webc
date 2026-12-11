# Nullfrissítéses SSG-oldalak szoftveres átirányítása és sziget-élettartam-kezelése

Az `ui/link` és a Fetch + DOMParser alapú, fokozatosan bővíthető PJAX-motor (kizárólag webes környezetben használható): automatikusan lekéri az azonos forrásból származó cél HTML-t, szinkronizálja a fejléc stílusait és az igény szerinti modulok szkriptjeit, eltávolítja a régi oldalszigetet, majd felszereli az új oldalszigetet.

## Használati példák

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exportált interfészek és konfigurációs konstansok

- `pjaxInit(conf_li)`: konfigurációkat ad át `[[PJAX_XXX, val], ...]` formátumban (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), és `[go, unmount]` értéket ad vissza
- `pjaxHook(key, mountFn)`: több belépési pontot átfogó, idempotens módon regisztrálja az oldalsziget felszerelési callbackjét: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: programozottan indítja el az oldalon belüli, frissítés nélküli átirányítást
