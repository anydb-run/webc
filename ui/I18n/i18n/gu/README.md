# મલ્ટી-ભાષા સ્વિચિંગ બટન અને વર્ચ્યુઅલ સ્ક્રોલિંગ પસંદગી પોપ-અપ

`@i18n.site/lang` ભાષા યાદીને એકત્રિત કરી, `Box` અને `Scroll` ના સંયોજનથી રિફ્રેશ વગર ભાષા સ્વિચિંગનો અનુભવ પ્રદાન કરે છે.

## ઉપયોગનું ઉદાહરણ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ઇન્ટરફેસ વર્ણન

- ડિફોલ્ટ ઍક્સપોર્ટ `I18n(dom, code_li, pop_dom, onPick)` : ભાષા આઈકોન બટન મોંટ કરે અને `unmount()` પરત કરે
- નામ ઍક્સપોર્ટ `i18nOpen(pop_dom, code_li, onPick, onClose)` : સીધું ભાષા પસંદગી વિંડો ખોલે
