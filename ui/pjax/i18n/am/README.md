# ዜሮ-ሪፍሬሽ SSG ገጽ ለስላሳ አደላ እና የጦቃይ ሕይወት ዑደት

በ `ui/link` እና Fetch + DOMParser ላይ የተመሠረተ፣ ቀስ በቀስ የሚጨምር PJAX ኢንጅን (ለዌብ ተግባራዊ ብቻ)፦ ከተመሳሳይ ምንጭ የዒላማ HTML በራስ-ሰር ይሰበስበሳል፣ የራስ ምልክት ስታይሎችን እና በፍላጎት የሚፈጠሩ ሞዱል ስክሪፕቶችን ያመሳስላል፣ የቅድመ ገጽ ጦቃዮችን ያስወግዳል እና አዳዲስ ገጽ ጦቃዮችን ያስገባል።

## የአጠቃቀም ምሳሌ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## የሚፈረጁ መገናኛዎች እና የማዋቀር ቋሚዎች

- `pjaxInit(conf_li)`፦ በ `[[PJAX_XXX, val], ...]` መልኩ ማዋቀር ያስገባል (`PJAX_MAIN`፣ `PJAX_SKIP`፣ `PJAX_SWAP`፣ `PJAX_DONE`፣ `PJAX_CACHE`)፣ `[go, unmount]` ይመልሳል
- `pjaxHook(key, mountFn)`፦ ከብዙ ግቤቶች Bundle በላይ ተደጋጋማ-አንጻራዊ ማቅረብ የገጽ ጦቃይ መጫን ተመልሶ-ጥሪ `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`፦ በፕሮግራም መንገድ በካቱ ውስጥ ያለ ሪፍሬሽ አደላ ያነሳሳል
