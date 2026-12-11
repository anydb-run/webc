# Peralihan Lembut Halaman SSG Tanpa Penyegaran Ulang dan Siklus Hidup Pulau Terisolasi

Mesin PJAX peningkatan progresif berdasarkan `ui/link` dan Fetch + DOMParser (hanya untuk sisi Web): secara otomatis mengambil HTML target se-sumber, menyinkronkan gaya header dan skrip modul sesuai kebutuhan, mencopot pulau terisolasi halaman lama, serta memasang pulau terisolasi halaman baru.

## Contoh Penggunaan

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Antarmuka Ekspor dan Konstanta Konfigurasi

- `pjaxInit(conf_li)`: menerima konfigurasi dalam format `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), mengembalikan `[go, unmount]`
- `pjaxHook(key, mountFn)`: mendaftarkan secara idempoten callback pemasangan pulau terisolasi halaman `mountFn(main, url, path, hash) => unmount` melintasi beberapa Bundle entri
- `pjaxGo(url)`: memicu peralihan tanpa penyegaran ulang dalam situs secara terprogram
