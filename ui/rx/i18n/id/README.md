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

- `hook(replay = false)` mengembalikan `[on, emit]`. Saat callback yang sama berlangganan berulang kali, hanya akan didaftarkan sekali. Setelah `replay` diaktifkan, pelanggan baru akan langsung menerima parameter dari pemicuan terakhir
- `val(init)`: Membuat nilai responsif dan mengembalikan `[get, set, sub]`, jika nilai tidak berubah, notifikasi otomatis dilewati melalui `Object.is`
- `calc(dep_li, fn)`: Menghasilkan nilai komputasi turunan berdasarkan daftar sinyal dependensi, mengembalikan `[get, unmount, sub]`
- `bind(src, fn)`: Menjalankan callback sekali secara langsung dan berlangganan perubahannya, mengembalikan fungsi pembatal langganan

## Pendaftaran dan pembatalan pendaftaran callback opsional

`setter(apply)` membuat fungsi pendaftaran untuk satu opsi atau sekumpulan callback yang diganti bersama-sama, misalnya `let onError` dan `const setOnError = setter((fn) => (onError = fn))`. Memanggil `setOnError(fn)` mengembalikan fungsi pembatalan pendaftaran untuk kali ini. Saat fungsi yang sama diatur berulang kali, fungsi pembatalan lama tidak akan menghapus pendaftaran baru. `setOnError(null)` membersihkan callback. Untuk pendaftaran dengan banyak parameter, `apply` menerima semua parameter sesuai urutan aslinya, dan saat dibatalkan, seluruh grup akan dihapus.

## Opsi untuk pemanggilan sekali saja

`optionsNew(define, defaults)` membuat opsi independen untuk setiap pemanggilan. `define(update)` mengembalikan sekumpulan metode pengaturan bernama, dan `update` memperbarui instansi saat ini serta mengembalikannya. Lihat [Perenderan Markdown](https://webc.site/zh/ui/markdown) untuk penggunaannya.

## Siaran lintas tab

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` menggunakan `BroadcastChannel` bawaan peramban. `post(data)` mengirim pesan ke instansi lain di saluran yang sama asal dan namanya. Instansi ini tidak menerima pesan yang dikirimnya sendiri. `on(fn)` mengembalikan fungsi pelepasan, dan `close()` menutup saluran.
