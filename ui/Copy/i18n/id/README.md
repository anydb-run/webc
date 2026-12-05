# Komponen tombol salin sekali klik (dengan notifikasi status berhasil dan pengaturan ulang otomatis)

Kontrol penyalinan lintas platform, berjalan di bawah Web dan Lynx melalui satu set primitif fungsional yang sama.

## Contoh penggunaan

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Penjelasan parameter

- `dom`: Node tujuan pemasangan
- textGet: fungsi `() => string` yang membaca teks yang akan disalin saat diklik
- Nilai kembalian: fungsi pembersih `unmount()`, menghancurkan langganan peristiwa dan bahasa
