# Peralihan lembut halaman SSG tanpa penyegaran dan kitar hayat pulau terpencil

Enjin PJAX peningkatan progresif berasaskan `ui/link` dan Fetch + DOMParser (hanya untuk Web): secara automatik mengambil HTML sasaran dari sumber yang sama, menyegerakkan gaya pengepala dan skrip modul mengikut keperluan, menyahpasang pulau terpencil halaman lama serta memasang pulau terpencil halaman baharu.

## Contoh penggunaan

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Antara muka pengesportan dan pemalar konfigurasi

- `pjaxInit(conf_li)`: menerima konfigurasi dalam format `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), dan mengembalikan `[go, unmount]`
- `pjaxHook(key, mountFn)`: mendaftar secara idempoten merentasi pelbagai Bundle masuk untuk fungsi balik pemasangan pulau terpencil halaman `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: mencetuskan peralihan dalaman tanpa penyegaran secara pengaturcaraan
