# የደንበኛ ሮውቲንግ እና የገጽ ሽግግር

ሮውቲንግን በአራት አስፈላጊ ፈንክሽኖች ያስጀምሩ። ምርጫዊ ባህሪያት ካዋቀሩ በኋላ `mount(main)`ን በመጠቀም ዋናውን ኮንቴይነር ያያዙ፣ በድረ-ገጹ ውስጥ ያሉ ሊንኮችን መቆርጥ ይጀምሩ።

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## አራቱ አስፈላጊ ፈንክሽኖች

- `routeParse(pathname, hash)` የሚመልሰው `[lang, out, hash, canonicalPath?]` ነው፤ በቅደም-ተከተል ቋንቋ፣ የገጽ መለያ፣ አንኦር እና መደበኛ መንገድ።
- `pageLoad(lang, out, signal)` የገጽን መረጃ ያገኛል፣ የሚመልሰው `[RT_OK, page_li, side_li?]` ነው። ገጹ ሲፈጠር `[RT_NOT_FOUND, page_li]`፣ የአውታረ መረብ ስህተት ሲኖር `[RT_NET_ERR, err]` ይመልሳል。
- `viewLoad(page_li, is_nf, signal)` የእይታ ሞጁልን ያጭናል፤ `is_nf` 404 ገጽ መሆኑን ያመለክታል።
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` እይታውን ያስገባል፤ ይህን ገጽ ለማስወገድ የሚያገለግል ፈንክሽን ሊመልስ ይችላል።

## ምርጫዊ ባህሪያት

- `setKeepScroll(['ui/index'])` የስክሮል ቦታውን ለማስታወስ የሚያስፈልጉትን ገጾች ዝርዝር በመለያ ይወስናል። ሲውጡ በመንገድ እና በመጠይቅ መለኪያዎች መሠረት ቦታውን ይቀመጣል፤ በመደበኛ ሊንክ ሲመለሱ እይታው ከተገጠመ ወዲያውኑ ይመልሳል። አንኦር ያለው ሊንክ በቅድሚያ ወደ ዒላሙ ይደርሳል፤ የአሳሹ የፊት እና የኋላ ትዕዛዞች ግን ከመውጣት በፊት የነበረውን ቦታ ይመልሳሉ።
- `setSkip(prefix_li)` ለመሸሽ የሚወሰኑትን የመንገድ ቅድመ-መለያዎች ይወስናል። `setHashRoute(true)` ለኦፍላይን አንኦር ሮውቲንግ ይጠቅማል። `setCache(false)` እና `setPrefetch(false)` በቅደም-ተከተል የገጽ ካሽን እና በመውለል የሚከናወነውን ቅድመ-ጭነት ይዘጋሉ።
- `setOnStart(fn)` ጥያቄውን ከመላክ በፊት `fn(url)`ን ያስፈጽማል፤ ጭነቱን ለማቆም የሚያመለክት ፈንክሽን ሊመልስ ይችላል። `setInitialCleanup(fn)` የመነሻውን ገጽ የማስወገድ አሠራር ይሰጣል።
- `setOnSwap(fn)` እይታው ከመተካት በፊት `fn(page_li, side_li, route_li, is_nf, signal)`ን ያስፈጽማል። `setOnDone(fn)` ከተጠናቀቀ በኋላ `fn(url, canonicalPath, hash, is_nf)`ን ያስፈጽማል። `setOnError(fn)` ደግሞ `fn(url, err)`ን ይቀበላል。

## የገጽ ክዋኔዎች

`go(url, force?)` መንገድ ለመቀየር ጥያቄ ይልካል፤ `curState()` የአሁኑን ቦታ ያንብባል፣ `cacheClear()` ደግሞ ካሹን ያጸዳል። ከአፕሊኬሽኑ ሲወጡ `unmount()`ን ይጠቀሙ፤ ይህም በመንገድ ላይ ያሉ ጥያቄዎችን ይቆማል፣ ተከታትኞቹን ያስወግዳል እና የአሁኑን ገጽ ያስወግዳል።
