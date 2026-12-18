# Wadah nilai responsif minimalis dan langganan turunan

Wadah sinyal responsif berbasis fungsi murni tanpa dependensi, menyediakan wadah status, komputasi turunan, dan pengikatan efek samping.

## Contoh penggunaan

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Antarmuka yang diekspor

- `hook(replay = false)`：Membuat bus berlangganan modular berbasis `Set` `[on, emit]`; saat `replay` diaktifkan, pelanggan berikutnya akan langsung menerima parameter dari pemicuan terakhir
- `val(init)`: Membuat nilai responsif dan mengembalikan `[get, set, sub]`, jika nilai tidak berubah, notifikasi otomatis dilewati melalui `Object.is`
- `calc(dep_li, fn)`: Menghasilkan nilai komputasi turunan berdasarkan daftar sinyal dependensi, mengembalikan `[get, unmount, sub]`
- `bind(src, fn)`: Menjalankan callback sekali secara langsung dan berlangganan perubahannya, mengembalikan fungsi pembatal langganan
