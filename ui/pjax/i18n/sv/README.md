# SSG-sidors mjuk omdirigering utan uppdatering och livscykel för isolerade sidomiljöer

Progressivt förstärkt PJAX-motor baserad på `ui/link` samt Fetch + DOMParser (endast för webb): hämtar automatiskt HTML från mål på samma domän, synkroniserar head-stilar och skript för moduler vid behov, avinstallerar den gamla sidans isolerade miljö och monterar den nya.

## Användningsexempel

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exporterade gränssnitt och konfigurationskonstanter

- `pjaxInit(conf_li)`: tar emot konfiguration i formatet `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) och returnerar `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotent registrering av monteringsanrop för isolerade sidomiljöer över flera Bundle-ingångar: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: utlöser programmatiskt en omdirigering utan uppdatering inom siten
