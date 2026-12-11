# Mehki prehod med SSG stranmi brez osveževanja in življenjski cikel otokov

Postopno izboljšani PJAX-motor na podlagi `ui/link` in Fetch + DOMParser (samo za spletno okolje): samodejno pridobi cilj HTML z iste domene, sinhronizira slog glave in skripte modulov po potrebi, raznamesti stari otok strani ter namesti novega.

## Primer uporabe

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Izvoženi vmesniki in konstante konfiguracije

- `pjaxInit(conf_li)`: preda konfiguracijo v obliki `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) in vrne `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotentno registrira povratno funkcijo za namestitev otoka strani `mountFn(main, url, path, hash) => unmount` čez več vstopnih točk Bundle
- `pjaxGo(url)`: programsko sproži prehod znotraj mesta brez osveževanja
