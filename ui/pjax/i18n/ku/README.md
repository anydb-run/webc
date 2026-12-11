# Derbasbûna nerm a rûpelên SSG bê nûvekirin û jiya-demjimêra giravên tenê

Motora PJAX a pêşveçûna pêşketî ya li ser bingeha `ui/link` û Fetch + DOMParser (tenê ji bo aliyê Webê): bi awayekî xweber HTML-a armanca heman domînê dikişîne, şêwazên serserî û skriptên modulên li gorî pêdiviyê hevaheng dike, girava tenê ya rûpela kevn ji kar dixe û girava tenê ya rûpela nû saz dike.

## Mînakên bikaranînê

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Derxistina navendên API-yê û sabîtên mîhengê

- `pjaxInit(conf_li)`: li gorî `[[PJAX_XXX, val], ...]` mîheng dişîne (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) û `[go, unmount]` vedigerîne
- `pjaxHook(key, mountFn)`: di nav gelek Bundle-ên xwedî dergehên cuda de, bi awayekî idempotent paşveçûna sazkirina girava tenê ya rûpelê `mountFn(main, url, path, hash) => unmount` tomar dike
- `pjaxGo(url)`: bi awayekî bernameyî derbasbûna navxweyî ya bê nûvekirin dest pê dike
