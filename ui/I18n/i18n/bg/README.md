# Бутон за превключване между езици и изскачащ прозорец за избор чрез виртуално превъртане

Интегрира списъка с езици от `@i18n.site/lang` и използва `Box` и `Scroll`, за да осигури превключване между езици без презареждане.

## Пример за използване

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Описание на интерфейса

- По подразбиране се експортира `I18n(dom, code_li, pop_dom, onPick)`: свързва иконата на езика с бутон и връща `unmount()`
- Експортира по име `i18nOpen(pop_dom, code_li, onPick, onClose)`: директно отваря прозореца за избор на език
