# Meko preusmjeravanje SSG stranica bez osvježavanja i životni ciklus izoliranih područja

Postupno poboljšani PJAX mehanizam temeljen na `ui/link` te Fetch + DOMParser (dostupan samo za web): automatski preuzima ciljani HTML s istog domena, sinhronizira stilove zaglavlja i skripte modula po potrebi, odmontira izolirano područje stare stranice te montira izolirano područje nove stranice.

## Primjeri uporabe

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Izvozne sučelje i konstante konfiguracije

- `pjaxInit(conf_li)`: prima konfiguraciju u obliku `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) te vraća `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotentno registrira povratnu funkciju za montiranje izoliranog područja stranice kroz više ulaznih Bundleova: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: programski pokreće preusmjeravanje unutar stranice bez osvježavanja
