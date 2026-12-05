# മൾട്ടി-ഭാഷ സ്വിച്ച് ബട്ടണും വെർച്വൽ സ്ക്രോൾ സെലക്ഷൻ പപ്പുപും

`@i18n.site/lang` ലെ ഭാഷ ലിസ്റ്റ് ഇന്റഗ്രേറ്റ് ചെയ്ത്, `Box` ഉം `Scroll` ഉം യോജിപ്പിച്ച് റിഫ്രഷ്‌ലസ് ഭാഷ സ്വിച്ചിംഗ് പരിണിതം നൽകുന്നു.

## ഉപയോഗ ഉദാഹരണം

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ഇന്റർഫേസ് വിവരണം

- ഡിഫോൾട്ട് എക്സ്പോർട്ട് `I18n(dom, code_li, pop_dom, onPick)`: ഭാഷ ഐക്കൺ ബട്ടൺ മൗണ്ട് ചെയ്ത് `unmount()` തിരികെ നൽകുന്നു
- നെയ്ംഡ് എക്സ്പോർട്ട് `i18nOpen(pop_dom, code_li, onPick, onClose)`: നേരിട്ട് ഭാഷ സെലക്ഷൻ വിൻഡോ തുറക്കുന്നു
