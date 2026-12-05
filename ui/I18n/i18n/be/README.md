# Кнопка пераключэння паміж мовамі і ўсплывальнае акно выбару для віртуальнай пракручкі

Інтэгруйце спіс моў `@i18n.site/lang` і, спалучыўшы `Box` з `Scroll`, забяспечце пераключэнне моў без абнаўлення старонкі.

## Прыклад выкарыстання

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Апісанне інтэрфейсу

- Па змаўчанні экспартуецца `I18n(dom, code_li, pop_dom, onPick)`: мацуе кнопку значка мовы і вяртае `unmount()`
- Імянны экспарт `i18nOpen(pop_dom, code_li, onPick, onClose)`: непасрэдна адкрывае акно выбару мовы
