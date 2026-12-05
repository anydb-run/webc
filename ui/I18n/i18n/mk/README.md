# Копче за менување на јазик и скокачки прозорец за избор со виртуелно скролување

Интегрирајте ја листата со јазици `@i18n.site/lang`, комбинирајќи ги `Box` и `Scroll` за да овозможите искуство за менување на јазик без освежување.

## Пример за употреба

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Опис на интерфејсот

- Стандардно се извезува `I18n(dom, code_li, pop_dom, onPick)`: го монтира копчето со иконата за јазик и враќа `unmount()`
- Именуван извоз `i18nOpen(pop_dom, code_li, onPick, onClose)`: директно прикажува скокачки прозорец за избор на јазик
