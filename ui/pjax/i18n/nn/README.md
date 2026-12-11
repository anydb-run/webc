# Mjauk SSG-sideomleiing utan oppdatering og øyarlivssyklus

Ein PJAX-motor for progressiv forsterking basert på `ui/link` og Fetch + DOMParser (berre for nett): hentar automatisk HTML frå same opphav, synkroniserer hovudstilar og modulskript ved behov, avmonterer den gamle sideøya og monterer den nye sideøya.

## Bruksempel

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eksportert grensesnitt og konfigurasjonskonstantar

- `pjaxInit(conf_li)`: tek imot konfigurasjonar som `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) og returnerer `[go, unmount]`
- `pjaxHook(key, mountFn)`: registrerer idempotentt monteringstilbakekallinga for sideøyar `mountFn(main, url, path, hash) => unmount` på tvers av fleire inngangspunkts-Bundles
- `pjaxGo(url)`: utløyser programmatisk ein omleiing utan oppdatering innan nettstaden
