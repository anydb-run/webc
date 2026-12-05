# دوگمەی گۆڕینی فرەزمان و پەنجەرەی هەڵبژاردنی سکرۆڵی خەیاڵی

لیستی زمانەکانی `@i18n.site/lang` تێکەڵ دەکات، لەگەڵ `Box` و `Scroll` ئەزموونی گۆڕینی زمان بەبێ نوێکردنەوەی لاپەڕە پێشکەش دەکات.

## نموونەی بەکارهێنان

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ڕوونکردنەوەی ئینتەرفەیس

- هەناردەی بنەڕەتی `I18n(dom, code_li, pop_dom, onPick)`: دوگمەی ئایکۆنی زمان دادەمەزرێنێت و `unmount()` دەگەڕێنێتەوە
- هەناردەی ناوەکی `i18nOpen(pop_dom, code_li, onPick, onClose)`: ڕاستەوخۆ پەنجەرەی هەڵبژاردنی زمان دەکاتەوە
