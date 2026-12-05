# Көп тілді ауыстыру түймесі мен виртуалды айналдыруды таңдау терезесі

`@i18n.site/lang` тілдер тізімін біріктіріп, `Box` пен `Scroll` арқылы бетті жаңартпай тіл ауыстыру тәжірибесін ұсынады.

## Қолдану мысалы

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Интерфейс сипаттамасы

- Үнсіз тәсіл ретінде `I18n(dom, code_li, pop_dom, onPick)` экспорты: тіл белгішесінің батырмасын орнатып, `unmount()` қайтарады
- Аталған экспорт `i18nOpen(pop_dom, code_li, onPick, onClose)`: тіл таңдау терезесін бірден ашады
