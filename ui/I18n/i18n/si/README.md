# බහු භාෂා මාරු බොත්තම සහ අතරික ස්ක්‍රෝල් තේරීම් පොප්-අප්

`@i18n.site/lang` භාෂා ලැයිස්තුව ඒකාබද්ධ කර, `Box` සහ `Scroll` භාවිතයෙන් රිෆ්‍රෆ් රහිතව භාෂාව මාරු කරගත හැකි අත්දැකීමක් ලබා දේ.

## භාවිතා උදාහරණ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## API විස්තර

- පෙරනිමි ආපැලගත `I18n(dom, code_li, pop_dom, onPick)`: භාෂා ඡායාරූප බොත්තම ස්ථාපනය කර `unmount()` ආපසු ලබා දේ
- නාමික ආපැලගත `i18nOpen(pop_dom, code_li, onPick, onClose)`: භාෂා තේරීම් කවුළුව කෙලින්ම විවෘත කරයි
