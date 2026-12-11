# Mjúk umskipti SSG-síðna án endurhleðslu og lífsferill einangraðra eininga

Stigvaxandi PJAX-vél byggð á `ui/link` og Fetch + DOMParser (aðeins fyrir vef): sækir sjálfkrafa mark-HTML frá sama uppruna, samstillir hausstíla og einingaskriftur eftir þörfum, aftengir einangraðar einingar gömlu síðunnar og tengir einangraðar einingar nýju síðunnar.

## Notkunardæmi

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Útflutningsviðmót og stillingarfastar

- `pjaxInit(conf_li)`: stillingar eru bornar fram sem `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) og skilar `[go, unmount]`
- `pjaxHook(key, mountFn)`: skráir á idempótískan hátt afturkall fyrir tengingu einangraðra eininga þvert á Bundle með mörgum inngöngum, `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: kallar fram umskipti innan síðunnar án endurhleðslu með forritunarhætti
