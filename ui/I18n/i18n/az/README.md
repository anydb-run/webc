# Çoxdilli keçid düyməsi və virtual sürüşmə seçim pəncərəsi

`@i18n.site/lang` dil siyahısını inteqrasiya edir, `Box` və `Scroll` ilə birlikdə səhifə yenilənmədən dil dəyişdirmə təcrübəsi təqdim edir.

## İstifadə nümunəsi

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## İnterfeys təsviri

- Defolt ixrac `I18n(dom, code_li, pop_dom, onPick)`: dil ikonası düyməsini yerləşdirir və `unmount()` qaytarır
- Adlandırılmış ixrac `i18nOpen(pop_dom, code_li, onPick, onClose)`: birbaşa dil seçim pəncərəsini açır
