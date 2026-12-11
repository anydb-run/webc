# Noll oppdatering SSG-sider: myk navigasjon og livssyklus for isolerte øyer

En progressivt forbedret PJAX-motor basert på `ui/link` og Fetch + DOMParser (kun for nettleseren): henter automatisk mål-HTML fra samme opphav, synkroniserer head-stiler og modulskript etter behov, avinstallerer den gamle sidens isolerte øy og monterer den nye sidens isolerte øy.

## Bruksempel

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eksporterte grensesnitt og konfigurasjonskonstanter

- `pjaxInit(conf_li)`: mottar konfigurasjon i formatet `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) og returnerer `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotent registrering av monteringsreturkall for isolerte øyer på tvers av flere inngangspunkter i Bundle: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: utløser programmatisk en myk navigasjon innenfor nettstedet uten sideoppdatering
