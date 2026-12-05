# የብዙ ቋንቋዎች መቀያየሪ ቁልፍ እና የምናባዊ ስክሮል ምርጫ መነሳሻ መስኮት

`@i18n.site/lang` የቋንቋዎችን ዝርዝር በማካተት፣ `Box` እና `Scroll`ን በመጠቀም ያለገልባጥ የቋንቋ መቀየሪያ ልምድ ይሰጣል።

## የአጠቃቀም ምሳሌ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## የመሳሪያ መግለጫ

- በነባሪ `I18n(dom, code_li, pop_dom, onPick)`ን ያውጣል፦ የቋንቋ ምልክት ቁልፍን ያስገጥማል እና `unmount()`ን ይመልሳል
- `i18nOpen(pop_dom, code_li, onPick, onClose)` የሚል ስም በመስጠት ይውጣ፤ የቋንቋ ምርጫ መስኮቱን በቀጥታ ይከፍታል
