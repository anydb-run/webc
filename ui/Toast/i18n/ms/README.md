# Bar pemberitahuan mesej ringan jenis tindanan (menyokong mod biasa dan ralat)

Memaparkan bar pemberitahuan terapung yang boleh ditutup secara manual atau hilang secara automatik di penjuru kanan atas skrin, serasi dengan Web dan Lynx.

## Contoh penggunaan

```js
import { toast, toastErr } from './Toast/_.js'

toast('Pengubahsuaian telah disimpan', 3)
toastErr('Permintaan rangkaian gagal')
```

## Parameter dan eksport

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Memaparkan bar pemberitahuan dan mengembalikan fungsi `close()` untuk menutupnya; apabila `timeout_s = 0`, ia tidak akan ditutup secara automatik
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Memaparkan bar pemberitahuan dengan gaya ralat berwarna merah
- Eksport lalai adalah sama seperti `toast`
