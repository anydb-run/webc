# Wadah tampilan kode terang dan salin satu klik

Blok kode dan kotak perintah satu baris dengan tekstur kaca bergradasi terang, dilengkapi tombol salin berikon `Copy`.

## Poin-poin Integrasi

Jika hanya menampilkan satu blok teks, gunakan `Code(dom, text)`. Penanda bahasa dan mode inline dapat dihilangkan. Saat perintah berubah, langsung panggil `setText(next)`; tombol salin akan membaca konten yang telah diperbarui. Saat blok kode dihapus, panggil `unmount()` untuk membersihkan interaksi penyalinan sekaligus.

## Contoh penggunaan

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameter dan nilai kembalian

- `dom`: node induk tempat pemasangan
- `text`：String kode awal, yang kemudian diperbarui di tempat melalui `setText(text)`
- `lang`: penanda bahasa opsional
- `inline`: apakah mengaktifkan mode perintah ringkas satu baris, default `false`
- Mengembalikan `[setText, unmount]`: fungsi pembaruan konten dan fungsi pembersihan saat unmount
- Jika sudah ada node kode, gunakan ekspor bernama `codeCopy(root, code)` untuk menambahkan tombol salin ke kontainer. Memanggil fungsi pembersih yang dikembalikan akan menghapus tombol tersebut sambil tetap mempertahankan kode asli.
