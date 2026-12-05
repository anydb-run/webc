# Көп тилдүү которуу баскычы жана виртуалдык скролл тандоо поп-апы

`@i18n.site/lang` тилдер тизимин интеграциялап, `Box` жана `Scroll` компоненттерин айкалыштыруу аркылуу бараканы жаңылоосуз тилди алмаштыруу мүмкүнчүлүгүн камсыздайт.

## Колдонуу мисалы

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Интерфейс жөнүндө маалымат

- Демейкинде `I18n(dom, code_li, pop_dom, onPick)` функциясын экспорттоо: тил белгисинин баскычын орнотуп, `unmount()` функциясын кайтарат
- `i18nOpen(pop_dom, code_li, onPick, onClose)` функциясын атоо: тил тандоо терезесин түздөн-түз ачат
