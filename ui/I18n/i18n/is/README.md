# Tölkuvalshnappur og sprettigluggi fyrir val í sýndarleysingu

Samþætta tungumálayfirferðina úr `@i18n.site/lang` og nota `Box` ásamt `Scroll` til að bjóða upp á tungumálabreytingu án endurhlaðningar.

## Notkunardæmi

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Lýsing á viðmóti

- Sjálfgefin útflutningur `I18n(dom, code_li, pop_dom, onPick)`: festir tungumálstáknahnappinn og skilar `unmount()`
- Nafngreindur útflutningur `i18nOpen(pop_dom, code_li, onPick, onClose)`: opnar tungumálavalsgluggann beint
