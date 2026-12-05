# @webc.site/rx

Pustaka primitif reaktif ringan untuk komponen fungsional, berasaskan pemulangan tatasusunan dan bukannya instans kelas.

Menyediakan bekas keadaan boleh ubah `val`, nilai terbitan berbilang sumber `calc`, dan pengikatan kesan sampingan `bind`; keseluruhan pakej hanya 30 baris dan tiada kebergantungan luaran.

## Penggunaan

Demonstrasi daripada [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Cipta nilai reaktif [fungsi baca, fungsi tulis, fungsi langgan] dan nilai terbitan yang dikira
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Kemas kini keadaan sumber, secara automatik mencetuskan pengiraan semula terbitan dan panggilan balik terikat
countSet(3)

// Bersihkan pengikatan kesan sampingan dan pemerhatian terbitan
unBind()
stopCalc()
```

## Antara Muka

### val

`val(init)` mencipta bekas keadaan dan memulangkan tiga-tupel `[get, set, sub]`:

- `get()`: Membaca nilai keadaan semasa
- `set(next)`: Menyahduplikasi melalui perbandingan `Object.is`; apabila nilai berubah, semua pelanggan dimaklumkan dan nilai baharu dipulangkan
- `sub(fn)`: Mendaftar panggilan balik perubahan `fn(cur)`, dan memulangkan fungsi batal langganan `() => boolean`

### calc

`calc(dep_li, fn)` menerbitkan nilai reaktif baca sahaja berdasarkan tatasusunan sumber kebergantungan, dan memulangkan tiga-tupel `[get, stop, sub]`:

- `dep_li`: Senarai keadaan kebergantungan, setiap item dalam format sumber reaktif `[get, ..., sub]`
- `fn(...values)`: Fungsi tulen yang menerima nilai semasa setiap kebergantungan dan mengira hasil terbitan
- `stop()`: Membatalkan langganan kepada semua sumber induk secara sekali gus; boleh dipanggil semasa komponen dinyahpasang

### bind

`bind(src, fn)` memanggil `fn(src[0]())` sekali dengan nilai semasa, kemudian melanggan perubahan seterusnya.

Memulangkan fungsi batal langganan yang boleh digabungkan terus dengan proses pembersihan `unmount()` komponen.
