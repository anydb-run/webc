# Sekatan Tanpa Segar Semula dalam Tapak dan Pautan Luar dalam Tetingkap Baharu

Alat JS tulen untuk pelayar bagi mengelaskan pautan dan menyekat klik, pautan HTML sama sumber diserahkan kepada penghalaan atau PJAX untuk pengendalian tanpa segar semula, manakala pautan luar secara automatik ditetapkan untuk dibuka dalam tetingkap baharu (hanya terpakai untuk Web).

## Contoh Penggunaan

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Antara Muka Eksport

- `selfLink(a, e, skip_li)`: Menyekat laluan lalai bagi pautan HTML sama sumber dan mengembalikan `[url, same_doc, hash]` (pautan luar secara automatik ditambah `target="_blank"` dan `rel="noopener noreferrer"` serta mengembalikan `null`)
- `linkBind(root, onNav, skip_li)`: Mewakili peristiwa `click` pada bekas, dengan tandatangan fungsi balik `(url, same_doc, hash, link)`, dan mengembalikan fungsi nyahpasang
- `DEFAULT_SKIP_LI`: Senarai awalan sumber statik yang dilangkau secara lalai (`/static/`, `/ls/`, `/font/`, dsb.)
