# Kotak modal pop-up (mendukung overlay, tombol tutup, dan penutupan dengan Esc)

Lapisan modal buram untuk penempatan di tengah, mendukung konten kartu kustom dan callback penutupan.

## Contoh penggunaan

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Isi notifikasi')
  $add(card, title)
  return () => {}
})
```

## Deskripsi parameter

- `render(card, boxClose)`: Memuat konten pop-up dan dapat mengembalikan closure untuk pembersihan
- `dom`: Kontainer target untuk pemuatan, secara default menggunakan `$root()`
- `cls`: Kelas tambahan yang ditambahkan ke node akar `.Box` (misalnya `Wide` untuk pop-up lebar)
- `onClose`: Callback pemberitahuan setelah pop-up ditutup
- `closable`: Apakah overlay, tombol di pojok kanan atas, dan penutupan dengan `Esc` diizinkan, default `true`
