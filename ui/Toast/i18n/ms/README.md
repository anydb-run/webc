# Bar pemberitahuan mesej ringan jenis tindanan (menyokong mod biasa dan ralat)

Paparkan bar notifikasi yang ditindan di penjuru kanan atas skrin, yang boleh ditutup secara manual atau hilang secara automatik.

## Contoh penggunaan

```js
toast('Pengubahsuaian telah disimpan', 3)
toastRender((body, close) => {
  body.textContent = 'Kandungan tersuai'
  close()
})
toastErr('Permintaan rangkaian gagal')
```

## Parameter dan eksport

- `toast(msg, timeout_s = 5, dom = null)`：Memaparkan bar pemberitahuan teks biasa dan mengembalikan fungsi `close()` untuk menutup; apabila `timeout_s = 0`, ia tidak ditutup secara automatik
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` untuk kandungan tersuai dan mengembalikan fungsi pembersihan
- `toastErr(msg, timeout_s = 5, dom = null)`：Berkongsi pelaksanaan asas yang sama, memaparkan bar pemberitahuan teks dengan gaya ralat berwarna merah
- Eksport lalai adalah sama seperti `toast`
