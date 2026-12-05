# Kontainer gulir tumpang tindih virtual ringan untuk dua arah

Sembunyikan gulir bawaan dan gambar penggeser yang melayang serta dapat diseret di sumbu vertikal dan horizontal, kompatibel dengan `scroll-view` di Web dan Lynx.

## Contoh penggunaan

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameter dan nilai kembalian

- `dom`：Node induk luar dengan tinggi atau lebar tetap
- `axis`：Arah gulir, `'v'`（vertikal）atau `'h'`（horizontal）
- `cls`：Nama kelas gaya tambahan
- Mengembalikan `[inner, unmount, sync]`：Kontainer konten, fungsi penghancuran, dan fungsi perhitungan ulang ukuran
