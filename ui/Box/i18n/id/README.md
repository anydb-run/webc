# Kotak modal pop-up (mendukung overlay, tombol tutup, dan penutupan dengan Esc)

Lapisan modal efek kaca buram yang terpusat, mendukung konten kartu kustom, penutupan lewat klik pada overlay, dan tombol pintas `Esc`。

## Contoh penggunaan

```js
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
- `closable`：Menentukan apakah penutupan lewat overlay, tombol tutup, dan `Esc` diizinkan, default `true`
