# Side Panel laci samping

Komponen laci samping glassmorphism yang meluncur keluar, dilengkapi `ui/Scroll` bawaan untuk pengguliran virtual, penutupan melalui overlay, pintasan Esc, serta gestur geser untuk menutup di perangkat seluler.

## Poin-poin integrasi

Teruskan host dan `render(body, close)` untuk membuat drawer, lalu panggil `open()` untuk menampilkannya. `close()` menyembunyikan drawer sambil mempertahankan kontennya, dan `onClose()` opsional akan dieksekusi setelahnya. Untuk penghapusan permanen, panggil `unmount()`, yang juga menjalankan logika pembersihan yang dikembalikan oleh fungsi render konten.

## Penggunaan

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Isi laci'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameter

- `dom`: Kontainer induk untuk memasang node laci
- `render(body, close)`: Callback perenderan konten, dapat mengembalikan fungsi pembersihan
- `side`: Arah luncuran, dapat berupa `'left'` (default), `'right'`, `'top'`, `'bottom'`
- `onClose`: Callback yang dipicu saat ditutup

Mengembalikan `{ open, close, toggle, isOpen, body, sync, unmount }`.
