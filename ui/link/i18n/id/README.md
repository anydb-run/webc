# Pemblokiran tanpa refresh internal dan pembukaan tautan eksternal di jendela baru

Alat JS murni untuk mengklasifikasikan tautan dan mencegat klik di sisi peramban. Tautan HTML dari sumber yang sama ditangani oleh router, sedangkan tautan eksternal secara otomatis dibuka di jendela baru (hanya berlaku untuk Web).

## Poin integrasi

Saat terdapat beberapa tautan dinamis di dalam kontainer, cukup panggil `linkBind(root, onNav)` satu kali. `onNav` menerima alamat tujuan, apakah berada di halaman yang sama, jangkar, dan tautan asli. Halaman yang sudah ditangani oleh [Router](https://webc.site/zh/ui/router) tidak perlu diikat ulang. Saat kontainer dilepas, jalankan fungsi pelepasan yang dikembalikan.

## Contoh penggunaan

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## API yang diekspor

- `selfLink(a, e, skip_li?, local?)`: Mencegah alihan default untuk tautan HTML dari sumber yang sama dan mengembalikan `[url, same_doc, hash]` (tautan eksternal secara otomatis dilengkapi `target="_blank"` dan `rel="noopener noreferrer"` serta mengembalikan `null`)
- `linkBind(root, onNav, skip_li?, local?)`: Memproksi peristiwa `click` pada kontainer, tanda tangan pemanggilan baliknya `(url, same_doc, hash, link)`, dan mengembalikan fungsi pelepasan
- `DEFAULT_SKIP_LI`: Daftar awalan sumber daya statis yang secara default dilewati (`/static/`, `/ls/`, `/font/`, dll.)
- `local` bernilai `false` secara default. Saat pratinjau file lokal, berikan `true` untuk mencegat tautan jalur root dan jangkar dengan protokol yang sama.
