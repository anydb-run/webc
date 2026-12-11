# Sgioblachadh bog gun ùrachadh air duilleagan SSG agus cearcall-beatha nan eileanan

Inneal PJAX le leasachadh mean-fhàsach stèidhichte air `ui/link` agus Fetch + DOMParser (airson an t-saoghal-lìn a-mhàin): tarraing gu fèin-obrachail an HTML aig an aon thùs, co-òrdanaich stoidhlichean an ceannaidh agus sgriobtaran nam modalan mar a dh'fheumar, dì-cheangail eileanan na seann duilleige agus ceangail eileanan na duilleige ùire.

## Eisimpleir cleachdaidh

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eadar-aghaidhean às-mhalairt agus seasmhaichean rèiteachaidh

- `pjaxInit(conf_li)`: gabh ri rèiteachadh mar `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), agus till `[go, unmount]`
- `pjaxHook(key, mountFn)`: clàraich gu co-ionann thar iomadh Bundle an t-ghairm tilleadh airson eileanan duilleige a cheangal, `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: cuir gluasad taobh a-staigh làrach gun ùrachadh air bhog gu prògramach
