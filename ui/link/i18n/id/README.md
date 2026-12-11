# Pemblokiran tanpa refresh internal dan pembukaan tautan eksternal di jendela baru

Alat klasifikasi tautan dan pemblokiran klik berbasis JS murni untuk sisi browser. Tautan HTML asal-sama ditangani oleh routing atau PJAX tanpa refresh, sedangkan tautan eksternal secara otomatis diatur dibuka di jendela baru (hanya berlaku untuk sisi Web).

## Contoh penggunaan

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## API yang diekspor

- `selfLink(a, e, skip_li)`: Tautan HTML asal-sama dicegah alur defaultnya dan mengembalikan `[url, same_doc, hash]` (tautan eksternal secara otomatis dilengkapi `target="_blank"` dan `rel="noopener noreferrer"` serta mengembalikan `null`)
- `linkBind(root, onNav, skip_li)`: Mendelegasikan peristiwa `click` pada kontainer, tanda tangan callback-nya `(url, same_doc, hash, link)`, mengembalikan fungsi unmount
- `DEFAULT_SKIP_LI`: Daftar awalan sumber daya statis yang secara default dilewati (`/static/`, `/ls/`, `/font/`, dll.)
