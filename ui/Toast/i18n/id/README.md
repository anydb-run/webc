# Bilah pesan ringan bertumpuk (mendukung mode normal dan error)

Menampilkan bilah pesan melayang yang dapat ditutup secara manual atau hilang secara otomatis di pojok kanan atas layar, kompatibel dengan Web dan Lynx.

## Contoh penggunaan

```js
import { toast, toastErr } from './Toast/_.js'

toast('Perubahan telah disimpan', 3)
toastErr('Permintaan jaringan gagal')
```

## Parameter dan ekspor

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：Menampilkan bilah pesan dan mengembalikan fungsi `close()` untuk menutupnya, `timeout_s = 0` berarti tidak akan tertutup secara otomatis
- `toastErr(msg_or_render, timeout_s = 5, dom)`：Menampilkan bilah pesan dengan gaya error berwarna merah
- Ekspor default sama dengan `toast`
