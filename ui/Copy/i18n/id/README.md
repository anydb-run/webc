# Komponen tombol salin ikon sekali klik (dengan tooltip gelembung dan reset otomatis)

Saat diarahkan, tampilkan「Salin」. Setelah ditulis ke papan klip, tampilkan「Tersalin」; bila browser menolak menulis, tampilkan「Gagal menyalin」. Notifikasi akan kembali normal secara otomatis setelah dua detik.

## Poin integrasi

Teruskan fungsi pengambilan teks ke `Copy(dom, textGet)`. Misalnya, untuk menyalin isi kotak input gunakan `Copy(dom, () => input.value)`, sehingga nilai saat ini baru dibaca saat diklik. Tidak perlu mount ulang jika teks berubah. Panggil fungsi unmount yang dikembalikan saat meninggalkan halaman.

## Contoh penggunaan

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Penjelasan parameter

- `dom`: Node tujuan pemasangan
- `textGet()`：fungsi untuk membaca teks yang akan disalin setiap kali diklik, harus mengembalikan string
- Nilai kembalian: fungsi pembersih `unmount()` yang menghancurkan event, timer, dan langganan bahasa
