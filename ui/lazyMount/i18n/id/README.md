# Pemuatan Modul Asinkron dan Pemuat Coba Ulang

Tampilkan [Load](../Load/) segera saat dimuat; jika gagal, tampilkan tombol coba lagi. Setelah di-unload, hasil yang datang terlambat akan diabaikan.

## Poin Integrasi

Parameter wajib adalah host dan `loader(signal)`. Loader mengembalikan modul; fungsi default modul menerima host dan dapat mengembalikan fungsi unload. `onReady()` opsional akan dieksekusi setelah pemuatan berhasil atau setelah tombol coba lagi ditampilkan. `errTextGet()` menyediakan teks tombol coba lagi. Setelah fungsi unload dipanggil, modul yang datang terlambat tidak akan dipasang lagi.

## Contoh Penggunaan

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Gagal dimuat, klik untuk mencoba lagi'
)
```

## Parameter dan Nilai Kembali

- `host`: node wadah pemuatan
- `loader`: fungsi pemuat modul yang mengembalikan Promise `() => import(...)`, harus mengekspor secara default `(dom) => unmount`
- `onReady`: callback penyelesaian opsional (dipicu setelah pemuatan berhasil atau tombol coba ulang dirender)
- `errTextGet`: fungsi pembacaan teks kegagalan opsional `() => string`
- Mengembalikan fungsi pembersih `unmount()` untuk membatalkan pemuatan yang belum selesai dan melepas tampilan sub yang telah dimuat

## Memuat Modul dan Data Secara Bersamaan

`lazyView(host, load, render, failed?, onReady?, target?)` menampilkan status menunggu di dalam kontainer khusus. Setiap percobaan akan meneruskan `AbortSignal` baru ke `load`. Setelah berhasil, `render(result)` dipanggil; fungsi ini dapat mengembalikan fungsi pembersihan. Untuk tombol coba lagi yang kustom, teruskan `failed(button, host)`. `target` menentukan node yang ditandai sebagai sedang sibuk.

Panggil `lazyDialog(card, load, render, failed?)` di dalam callback render [Box](../Box/); dialog akan langsung difokuskan dan ditandai dengan `aria-busy`. Serahkan fungsi pembersihan yang dikembalikan ke dialog agar permintaan dapat dibatalkan saat ditutup.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
