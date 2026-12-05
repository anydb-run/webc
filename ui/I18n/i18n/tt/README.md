# Күп телле режимны алыштыру төймәсе һәм виртуаль күчереп утырту сайлау поп-апы

`@i18n.site/lang` телләр исемлеген интеграцияләп, `Box` һәм `Scroll` белән берләштерү аша яңартусыз тел алыштыру мөмкинлеге тәкъдим итә.

## Куллану мисалы

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Интерфейс аңлатмасы

- `I18n(dom, code_li, pop_dom, onPick)` функциясе стандарт рәвештә экспортлана: тел иконкасы төймәсен урнаштыра һәм `unmount()` функциясен кайтара
- Исем биреп экспортлау `i18nOpen(pop_dom, code_li, onPick, onClose)`: тел сайлау тәрәзәсен турыдан-туры ачу
