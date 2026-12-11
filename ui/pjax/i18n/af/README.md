# SSG-bladsye met nulverversing: sagte oorskakeling en eilandlewensiklus

'n Progressief verbeterde PJAX-enjin gebaseer op `ui/link` en Fetch + DOMParser (slegs van toepassing op die web): haal outomaties die HTML van die doelwit binne dieselfde oorsprong, sinchroniseer kopstyl en moduleskrifte na gelang van behoeftes, ontkoppel die ou bladsyeiland en koppel die nuwe bladsyeiland aan.

## Gebruikvoorbeelde

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eksporteerkoppelvlakke en konfigurasiekonstantes

- `pjaxInit(conf_li)`: gee konfigurasie in as `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), en gee `[go, unmount]` terug
- `pjaxHook(key, mountFn)`: registreer idempotent die aankoppeling van bladsyeilande oor verskeie Bundle-toegangspunte: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: aktiveer programmeermatig 'n oorskakeling binne die webwerf sonder verversing
