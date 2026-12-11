# Neilltuo meddal tudalennau SSG heb adnewyddu a chylchred bywyd ynysoedd

Peiriant PJAX datblygu graddol sy'n seiliedig ar `ui/link` a Fetch + DOMParser (ar gyfer terfyn y Gwe yn unig): tynnu HTML y targed o'r un parth yn awtomatig, cydamseru arddulliau'r pen a sgrïtiau meini pan fo angen, dadgosod ynysoedd y dudalen hen ac gosod ynysoedd y dudalen newydd.

## Enghraifft o ddefnydd

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Rhyngwyneb allforio a chysonion cyfluniad

- `pjaxInit(conf_li)`: pasio cyfluniad fel `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), gan ddychwelyd `[go, unmount]`
- `pjaxHook(key, mountFn)`: cofrestru pwerus ar draws sawl Bundle mewn llwybr i adlew gosod ynysoedd tudalen `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: sbarduno neilltuo heb adnewyddu o fewn y safle yn rhaglennol
