# Msongamano laini wa ukurasa wa SSG bila kupakia upya na mzunguko wa maisha ya visiwa

Injini ya PJAX ya kuboresha hatua kwa hatua iliyotegemea `ui/link` na Fetch + DOMParser (inatumika tu upande wa wavuti): hupakia kwa utendakazi HTML ya lengo la asili ile ile, hulinganisha mitindo ya kichwa na skripti za moduli zinazohitajika, huaisha kisiwa cha ukurasa cha zamani na kuunganisha kisiwa kipya cha ukurasa.

## Mfano wa matumizi

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Kiolesura cha kutolewa na vigezo vya usanidi

- `pjaxInit(conf_li)`: hupokea usanidi kwa mfumo wa `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), na kurudisha `[go, unmount]`
- `pjaxHook(key, mountFn)`: hurekodi kwa njia ya kufuataile kwenye Bundle zenye nguzo nyingi mwenendo wa kuunganisha kisiwa cha ukurasa `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: huanzisha usongamano ndani ya tovuti bila kupakia upya kwa njia ya programu
