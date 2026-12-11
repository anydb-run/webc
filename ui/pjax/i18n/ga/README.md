# Aistriú bog leathanach SSG gan athnuashanú agus saolré na n-oileán

Inneall PJAX fás-aermheánach bunaithe ar `ui/link` agus ar Fetch + DOMParser (do shcrín gréasáin amháin): tarraingíonn sé go huathoibríoch an HTML sprioc ón bhfotheideal céanna, comhthráthaíonn sé stíleanna an chinn agus scripteanna modúlacha de réir mar is gá, díshuiteálann sé oileán an seanleathanaigh agus cuireann sé oileán an leathanaigh nua san áit.

## Samplaí úsáide

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Comhéadain aschuir agus tairisigh chumraíochta

- `pjaxInit(conf_li)`: ghlacann sé cumraíocht mar `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) agus filleann sé `[go, unmount]`
- `pjaxHook(key, mountFn)`: cláraíonn sé, thar roinnt pointí iontrála Bundle, go h-idempótach an fón cúlaithe le haghaidh suiteáil oileán an leathanaigh `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: spreagann sé aistriú gan athnuashanú laistigh den láithreán go ríomhchlárach
