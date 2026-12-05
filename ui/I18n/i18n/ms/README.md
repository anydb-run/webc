# Butang untuk menukar bahasa dan tetingkap timbul bagi pilihan tatalan maya

Bersepadu dengan senarai bahasa `@i18n.site/lang`, digabungkan dengan `Box` dan `Scroll` untuk menyediakan pengalaman penukaran bahasa tanpa menyegarkan semula halaman.

## Contoh penggunaan

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Penerangan antara muka

- Eksport lalai `I18n(dom, code_li, pop_dom, onPick)`: memasang butang ikon bahasa dan mengembalikan `unmount()`
- Eksport bernama `i18nOpen(pop_dom, code_li, onPick, onClose)`: memaparkan tetingkap pilihan bahasa secara terus
