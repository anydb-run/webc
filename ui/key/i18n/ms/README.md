# Pengesanan status input papan kekunci dan pencetusan aksesibiliti

Menyediakan penentuan elemen input yang boleh disunting serta pengikatan pengaktifan papan kekunci Enter / Space, untuk kegunaan butang tersuai dan kekunci pintasan global.

## Perkara Penting dalam Pengintegrasian

Apabila mengintegrasikan pengaktifan papan kekunci untuk kongroller tersuai, gunakan `onKeyTap(el, fn)` untuk mengikat kekunci Enter dan ruang, serta laksanakan fungsi pembebasan yang dikembalikan semasa nyahpasang. Butang asli sudah mempunyai kelakuan pengaktifan papan kekunci. Untuk pintasan papan kekunci halaman, gunakan `isEditable(event.target)` terlebih dahulu untuk mengecualikan medan input teks.

## Contoh penggunaan

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Antara muka eksport

- `isEditable(el)`: Menentukan sama ada nod ialah `INPUT`, `TEXTAREA`, `SELECT` atau kawasan yang boleh disunting
- `onKeyTap(el, fn)`: Mengikat pencetusan kekunci `Enter` dan `Space` pada nod butang bukan asli dan mengembalikan fungsi pelepasan ikatan

## Senarai, Grid dan Tab

- `verticalStep(event)` mengembalikan `-1` untuk kekunci atas, dan `1` untuk kekunci bawah.
- `horizontalStep(event, root?)` memproses kekunci kiri dan kanan mengikut arah bacaan. Secara lalai, ia menggunakan arah dokumen; apabila bekas dihantar, penentuannya berdasarkan arah susun atur sebenar bekas tersebut.
- Kedua-dua fungsi ini hanya menghalang tingkah laku lalai bagi kekunci arah yang sepadan. Kekunci lain, kekunci semasa proses susunan aksara input, dan peristiwa yang telah diproses semuanya mengembalikan `0`.
- `cycleIndex(index, delta, size)` membuat gelung di antara hujung senarai dengan langkah `1` atau `-1`. Apabila tiada pilihan, bermula dari item pertama atau terakhir; senarai kosong mengembalikan `-1`.
