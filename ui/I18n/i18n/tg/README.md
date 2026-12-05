# Тугмаи иваз кардани забонҳо ва тирезаи афшураи интихоби скролли виртуалӣ

Интегратсияи рӯйхати забонҳои `@i18n.site/lang` бо истифода аз `Box` ва `Scroll` барои тағйир додани забон бе навсозии саҳифа.

## Мисоли истифода

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Шарҳи интерфейс

- Даромади пешфарз `I18n(dom, code_li, pop_dom, onPick)`：тугмаи рамзи забонро насб карда, `unmount()`-ро бармегардонад
- Номгузории содирот `i18nOpen(pop_dom, code_li, onPick, onClose)`: тирезаи интихоби забонро мустақиман мекушояд
