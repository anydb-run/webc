# Кнопка переключения языка и всплывающее окно выбора для виртуальной прокрутки

Интегрируйте список языков из `@i18n.site/lang` и, используя `Box` и `Scroll`, обеспечьте переключение языка без перезагрузки страницы.

## Пример использования

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Описание интерфейса

- По умолчанию экспортируется `I18n(dom, code_li, pop_dom, onPick)`: монтирует кнопку языковой иконки и возвращает `unmount()`
- Именованный экспорт `i18nOpen(pop_dom, code_li, onPick, onClose)`: сразу открывает окно выбора языка
