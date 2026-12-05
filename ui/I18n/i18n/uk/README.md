# Кнопка перемикання мов та спливаюче вікно вибору з віртуальним прокручуванням

Інтегрує список мов із `@i18n.site/lang` та поєднує `Box` і `Scroll`, щоб забезпечити перемикання мов без перезавантаження сторінки.

## Приклад використання

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Опис інтерфейсу

- Експорт за замовчуванням `I18n(dom, code_li, pop_dom, onPick)`: прив'язує кнопку з іконкою мови та повертає `unmount()`
- Іменований експорт `i18nOpen(pop_dom, code_li, onPick, onClose)`: безпосередньо відкриває вікно вибору мови
