# Bekas nilai responsif minimalis dan langganan terbitan

Bekas isyarat responsif fungsi tulen tanpa kebergantungan, menyediakan bekas status, pengiraan terbitan dan pautan kesan sampingan.

## Contoh penggunaan

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Antara muka eksport

- `hook(replay = false)` mengembalikan `[on, emit]`. Apabila callback yang sama dilanggan berulang kali, ia hanya didaftarkan sekali. Selepas `replay` diaktifkan, pelanggan baharu akan serta-merta menerima parameter daripada pemicuan terakhir
- `val(init)`：Mencipta nilai responsif dan mengembalikan `[get, set, sub]`; apabila nilai tidak berubah, pemberitahuan dilangkau secara automatik melalui `Object.is`
- `calc(dep_li, fn)`：Mengira nilai terbitan berdasarkan senarai isyarat kebergantungan, mengembalikan `[get, unmount, sub]`
- `bind(src, fn)`：Melaksanakan fungsi balik sekali serta-merta dan melanggan perubahan, mengembalikan fungsi pembatalan langganan

## Pendaftaran dan pembatalan pendaftaran callback pilihan

`setter(apply)` mencipta fungsi pendaftaran bagi satu pilihan atau satu set callback yang digantikan bersama, contohnya `let onError` dan `const setOnError = setter((fn) => (onError = fn))`. Panggilan `setOnError(fn)` mengembalikan fungsi pembatalan pendaftaran bagi pendaftaran kali ini. Apabila fungsi yang sama ditetapkan berulang kali, fungsi pembatalan lama tidak akan membatalkan pendaftaran baharu. `setOnError(null)` mengosongkan callback. Untuk pendaftaran berbilang parameter, `apply` menerima semua parameter mengikut urutan asal, dan semasa pembatalan, keseluruhan set akan diosongkan.

## Pilihan untuk panggilan sekali sahaja

`optionsNew(define, defaults)` mencipta pilihan berasingan untuk setiap panggilan. `define(update)` mengembalikan satu set kaedah penetapan bernama, dan `update` mengemas kini instans semasa serta mengembalikannya. Rujuk [Pemaparan Markdown](https://webc.site/zh/ui/markdown) untuk cara penggunaan.

## Siaran rentas tab

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` menggunakan `BroadcastChannel` asli pelayar. `post(data)` menghantar mesej kepada instans lain pada saluran yang sama nama dan asal. Instans ini tidak menerima mesej yang dihantar oleh dirinya sendiri. `on(fn)` mengembalikan fungsi penyahikatan, manakala `close()` menutup saluran.
