# Մարտկոցը լեզուների միջև անցնելու և վիրտուալ սահքով ընտրության պատուհանի համար

Ինտեգրեք `@i18n.site/lang` լեզուների ցանկը՝ `Box`-ի և `Scroll`-ի հետ համատեղ՝ առանց էջը թարմացնելու լեզու փոխելու փորձառություն ապահովելու համար։

## Օգտագործման օրինակ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Ինտերֆեյսի նկարագրություն

- `I18n(dom, code_li, pop_dom, onPick)`-ը դեֆոլտային կերպով արտածվում է․ կապում է լեզվի պատկերակի կոճակը և վերադարձնում `unmount()`-ը
- անվանումով արտածել `i18nOpen(pop_dom, code_li, onPick, onClose)`՝ անմիջապես բացելով լեզվի ընտրության պատուհանը
