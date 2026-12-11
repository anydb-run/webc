# Bar pemberitahuan mesej ringan jenis tindanan (menyokong mod biasa dan ralat)

Paparkan bar notifikasi yang ditindan di penjuru kanan atas skrin, yang boleh ditutup secara manual atau hilang secara automatik.

## Contoh penggunaan

```js
toast('Pengubahsuaian telah disimpan', 3)
toastErr('Permintaan rangkaian gagal')
```

## Parameter dan eksport

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Memaparkan bar pemberitahuan dan mengembalikan fungsi `close()` untuk menutupnya; apabila `timeout_s = 0`, ia tidak akan ditutup secara automatik
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Memaparkan bar pemberitahuan dengan gaya ralat berwarna merah
- Eksport lalai adalah sama seperti `toast`
