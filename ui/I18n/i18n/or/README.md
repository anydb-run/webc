# ବହୁଭାଷା ସ୍ୱିଚ୍ ବଟନ୍ ଏବଂ ଭର୍ଚୁଆଲ୍ ସ୍କ୍ରୋଲ୍ ଚୟନ ପପ୍-ଅପ୍ ୱିଣ୍ଡୋ

`@i18n.site/lang` ଭାଷା ତାଲିକାକୁ ଏକୀକୃତ କରି, `Box` ଏବଂ `Scroll` ସହ ମିଶି ରିଫ୍ରେଶ୍ ବିନା ଭାଷା ସ୍ୱିଚ୍ ଅନୁଭୂତି ପ୍ରଦାନ କରେ।

## ବ୍ୟବହାର ଉଦାହରଣ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ଇଣ୍ଟରଫେସ୍ ବିବରଣୀ

- ଡିଫଲ୍ଟ ଏକ୍ସପୋର୍ଟ `I18n(dom, code_li, pop_dom, onPick)`: ଭାଷା ଆଇକନ୍ ବଟନ୍ ମାଉଣ୍ଟ କରେ ଏବଂ `unmount()` ଫେରାଏ
- ନାମିତ ଏକ୍ସପୋର୍ଟ `i18nOpen(pop_dom, code_li, onPick, onClose)`: ସିଧାସଳଖ ଭାଷା ଚୟନ ୱିଣ୍ଡୋ ପପ୍-ଅପ୍ କରେ
