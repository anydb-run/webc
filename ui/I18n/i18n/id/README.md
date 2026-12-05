# Tombol alih bahasa dan pop-up pemilihan gulir virtual

Integrasikan daftar bahasa `@i18n.site/lang`, lalu kombinasikan dengan `Box` dan `Scroll` untuk menyediakan pengalaman beralih bahasa tanpa menyegarkan halaman.

## Contoh penggunaan

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Deskripsi antarmuka

- Secara default mengekspor `I18n(dom, code_li, pop_dom, onPick)`: memasang tombol ikon bahasa dan mengembalikan `unmount()`
- Menamai ekspor `i18nOpen(pop_dom, code_li, onPick, onClose)`：langsung memunculkan jendela pemilihan bahasa
