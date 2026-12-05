# Tetingkap timbul mod (menyokong topeng, butang tutup dan penutupan Esc)

Lapisan modal kaca kabur yang berpusat, menyokong kandungan kad tersuai dan panggilan balik penutupan.

## Contoh penggunaan

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Kandungan petunjuk')
  $add(card, title)
  return () => {}
})
```

## Penerangan parameter

- `render(card, boxClose)`：Memasang kandungan tetingkap timbul dan boleh mengembalikan penutupan pembersihan
- Kontena sasaran untuk dipasang, secara lalai menggunakan `$root()`
- `cls`: Nama kelas tambahan yang dilampirkan pada nod akar `.Box` (contohnya `Wide` untuk tetingkap timbul yang lebar)
- `onClose`: Panggilan balik pemberitahuan selepas tetingkap timbul ditutup
- `closable`: Sama ada membenarkan penutup, butang penjuru kanan atas dan `Esc` untuk menutup, lalai `true`
