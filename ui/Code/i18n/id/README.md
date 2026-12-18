# Wadah tampilan kode terang dan salin satu klik

Blok kode dan kotak perintah satu baris dengan tekstur kaca bergradasi terang, dilengkapi tombol salin berikon `Copy`.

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
