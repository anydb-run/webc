# Çoklu dil geçiş düğmesi ve sanal kaydırma seçim açılır penceresi

`@i18n.site/lang` dil listesini entegre eder, `Box` ve `Scroll` ile birlikte yenileme gerektirmeyen dil değiştirme deneyimi sunar.

## Kullanım örneği

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Arayüz Açıklaması

- Varsayılan dışa aktarım `I18n(dom, code_li, pop_dom, onPick)`: dil simgesi düğmesini bağlar ve `unmount()` döndürür
- İsimli dışa aktarım `i18nOpen(pop_dom, code_li, onPick, onClose)`: dil seçim penceresini doğrudan açar
