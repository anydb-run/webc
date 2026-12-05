# کثیراللہجہ بٹن اور ورچوئل اسکرولنگ انتخاب پاپ اَپ

`@i18n.site/lang` کی زبانوں کی فہرست کو انٹیگریٹ کریں، اور `Box` اور `Scroll` کو ملا کر بغیر صفحہ ریفریش کیے زبان تبدیل کرنے کا تجربہ فراہم کریں۔

## استعمال کی مثال

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## انٹرفیس کی وضاحت

- ڈیفالٹ طور پر `I18n(dom, code_li, pop_dom, onPick)` ایکسپورٹ کرتا ہے: زبان کے آئیکن والے بٹن کو ماؤنٹ کرتا ہے اور `unmount()` واپس کرتا ہے
- نامی ایکسپورٹ `i18nOpen(pop_dom, code_li, onPick, onClose)`: براہِ راست زبان کے انتخاب کی ونڈو کھولیں
