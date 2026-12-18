# Komponen tombol salin ikon sekali klik (dengan tooltip gelembung dan reset otomatis)

Kontrol salin ikon yang ringkas; saat di-hover atau diklik, statusnya ditampilkan melalui tooltip gelembung dan otomatis direset setelah dua detik.

## Contoh penggunaan

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Penjelasan parameter

- `dom`: Node tujuan pemasangan
- `textGet()`：fungsi untuk membaca teks yang akan disalin setiap kali diklik, harus mengembalikan string
- Nilai kembalian: fungsi pembersih `unmount()` yang menghancurkan event, timer, dan langganan bahasa
