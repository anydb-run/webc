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

- `hook(replay = false)`：Mencipta bas langganan modular berasaskan `Set` `[on, emit]`; apabila `replay` diaktifkan, pelanggan yang melanggan kemudian akan serta-merta menerima parameter yang dicetuskan kali terakhir
- `val(init)`：Mencipta nilai responsif dan mengembalikan `[get, set, sub]`; apabila nilai tidak berubah, pemberitahuan dilangkau secara automatik melalui `Object.is`
- `calc(dep_li, fn)`：Mengira nilai terbitan berdasarkan senarai isyarat kebergantungan, mengembalikan `[get, unmount, sub]`
- `bind(src, fn)`：Melaksanakan fungsi balik sekali serta-merta dan melanggan perubahan, mengembalikan fungsi pembatalan langganan
