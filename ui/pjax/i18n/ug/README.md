# نۆل يېڭىلاش SSG بەت يۇمشاق يۆتكەش ۋە ئارىلاش ھايات باسقۇچى

`ui/link` ۋە Fetch + DOMParser غا ئاساسلانغان تەدرىجىي كۈچەيتىلگەن PJAX ماتورى (پەقەت Web تەرەپكەلا ماس كېلىدۇ)：ئوخشاش مەنبەدىكى نىشان HTML نى ئاپتوماتىك تارتىدۇ، باش قىسىم ئۇسلۇبى ۋە زۆرۈرىيەتكە قاراپ مودۇل سىكلىپلىرىنى سىنخرونلاشتۇرىدۇ، كونا بەت ئارىلاشىنى چىقىرىۋېتىپ يېڭى بەت ئارىلاشىنى ئورۇنلاشتۇرىدۇ.

## ئىشلىتىش مىسالى

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## ئېكسپورت قىلىنىدىغان ئارايۈز ۋە تەڭشەك تۇراقلىقلىرى

- `pjaxInit(conf_li)`：`[[PJAX_XXX, val], ...]` شەكلىدە تەڭشەك كىرگۈزۈلۈپ (`PJAX_MAIN`، `PJAX_SKIP`، `PJAX_SWAP`، `PJAX_DONE`، `PJAX_CACHE`)، `[go, unmount]` قايتۇرىدۇ
- `pjaxHook(key, mountFn)`：كۆپ كىرىش نۇقتىسىدىكى Bundle لار ئارىسىدا بەت ئارىلاشىنى ئورۇنلاشتۇرۇش قايتا چاقىرىش ئىپادىسى `mountFn(main, url, path, hash) => unmount` نى تەكرارلانمايدىغان ھالدا رېگىستراتسىيە قىلىدۇ
- `pjaxGo(url)`：پروگرامما ئارقىلىق تور ئىچىدىكى يېڭىلاشسىز يۆتكەشنى قوزغىتىدۇ
