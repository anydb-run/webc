# Bilah pesan ringan bertumpuk (mendukung mode normal dan error)

Bilah pesan ditampilkan secara bertumpuk di pojok kanan atas layar, yang dapat ditutup secara manual atau hilang secara otomatis.

## Poin-poin integrasi

Satu teks dapat menggunakan `toast(msg)` atau `toastErr(msg)`. Jika perlu menyematkan tindakan, gunakan `toastRender(render)`. `render(body, close)` dapat mengembalikan fungsi pembersihan. Untuk pemberitahuan berkelanjutan, atur timeout ke 0, simpan fungsi penutup yang dikembalikan, dan panggil saat tugas selesai.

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
