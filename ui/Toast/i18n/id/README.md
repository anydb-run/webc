# Bilah pesan ringan bertumpuk (mendukung mode normal dan error)

Bilah pesan ditampilkan secara bertumpuk di pojok kanan atas layar, yang dapat ditutup secara manual atau hilang secara otomatis.

## Contoh penggunaan

```js
toast('Perubahan telah disimpan', 3)
toastRender((body, close) => {
  body.textContent = 'Konten kustom'
  close()
})
toastErr('Permintaan jaringan gagal')
```

## Parameter dan ekspor

- `toast(msg, timeout_s = 5, dom = null)`：Menampilkan bilah notifikasi teks murni dan mengembalikan fungsi `close()` untuk penutupan; saat `timeout_s = 0`, tidak akan tertutup secara otomatis
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` untuk konten kustom dan mengembalikan fungsi pembersihan
- `toastErr(msg, timeout_s = 5, dom = null)`：Menggunakan implementasi dasar yang sama, menampilkan bilah notifikasi teks dengan gaya kesalahan berwarna merah
- Ekspor default sama dengan `toast`
