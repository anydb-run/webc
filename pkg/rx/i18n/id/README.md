# @webc.site/rx

Pustaka primitif reaktif ringan untuk komponen fungsional, berbasis pengembalian array alih-alih instans kelas.

Menyediakan wadah state yang dapat diubah `val`, nilai turunan dari beberapa sumber `calc`, dan pengikatan efek samping `bind`. Seluruh paket hanya 30 baris dan tanpa dependensi eksternal.

## Penggunaan

Demo berasal dari [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Membuat nilai reaktif [fungsi baca, fungsi tulis, fungsi langganan] dan nilai turunan yang dihitung
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Memperbarui status sumber, secara otomatis memicu perhitungan ulang turunan dan callback pengikatan
countSet(3)

// Membersihkan binding efek samping dan pendengar turunan
unBind()
stopCalc()
```

## Antarmuka

### val

`val(init)` membuat kontainer status dan mengembalikan triplet `[get, set, sub]`:

- `get()`：Membaca nilai status saat ini
- `set(next)`：membandingkan dengan `Object.is` untuk menghilangkan duplikat; saat nilai berubah, semua subscriber akan diberitahu dan nilai baru akan dikembalikan
- `sub(fn)`：Mendaftarkan callback perubahan `fn(cur)`, mengembalikan fungsi untuk berhenti berlangganan `() => boolean`

### calc

menghasilkan nilai reaktif yang hanya dibaca berdasarkan array sumber dependensi, lalu mengembalikan tuple tiga elemen `[get, stop, sub]`:

- `dep_li`: Daftar status dependensi, setiap item adalah sumber reaktif dalam format `[get, ..., sub]`
- `fn(...values)`：fungsi murni yang menerima nilai-nilai saat ini dari setiap dependensi dan menghitung hasil turunan
- `stop()`：Sekaligus membatalkan langganan ke semua dependensi hulu, dapat dipanggil saat komponen dilepas

### bind

segera memanggil `fn(src[0]())` sekali dengan nilai saat ini, lalu berlangganan perubahan selanjutnya.

mengembalikan fungsi untuk berhenti berlangganan, yang dapat langsung digabungkan dengan proses pembersihan `unmount()` komponen
