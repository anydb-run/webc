# SSG-side-omdirigering uden opdatering og ø-livscyklus

En progressivt forstærket PJAX-motor baseret på `ui/link` og Fetch + DOMParser (kun til Web): henter automatisk mål-HTML fra samme domæne, synkroniserer header-stil og modul-scripts efter behov, afinstallerer den gamle side-ø og monterer den nye side-ø.

## Brugseksempel

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eksporterede grænseflader og konfigurationskonstanter

- `pjaxInit(conf_li)`: overgår konfiguration som `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), returnerer `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotent registrering af side-ø-monteringscallback på tværs af flere indgangspunkter i Bundle: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: udløser en opdateringsfri omdirigering inden for sitet på programmisk vis
