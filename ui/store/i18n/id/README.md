# Pembacaan dan Penulisan Kunci-Nilai Persisten Lokal

Mengenkapsulasi pembacaan dan penulisan string `localStorage` browser secara aman, kompatibel dengan SSR atau lingkungan tanpa izin penyimpanan.

## Poin-poin penting integrasi

Teruskan kunci penyimpanan non-kosong dan string nilai. `storeRead(key)` mengembalikan string kosong jika tidak ada catatan atau penyimpanan tidak tersedia. Saat perlu menyimpan data terstruktur, pihak pemanggil memilih metode pengkodean. Gunakan kunci terpisah untuk setiap komponen agar preferensi satu sama lain tidak tertimpa.

## Contoh Penggunaan

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Antarmuka Ekspor

- `storeRead(key)`: Membaca nilai string berdasarkan kunci, mengembalikan string kosong jika lingkungan penyimpanan tidak tersedia atau nilainya kosong
- `storeWrite(key, val)`: Menulis nilai string berdasarkan kunci, akan dilewati secara diam-diam jika `key` kosong atau lingkungan tidak mendukung
