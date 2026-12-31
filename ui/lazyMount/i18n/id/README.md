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

## Mount on-demand di konten yang ada

`lazyCached(host, un_li, [load, peek], render)` digunakan bersama [preload](../preload/). Jika cache sudah ada, render dilakukan secara sinkron. Saat memuat pertama kali, progress ditampilkan di node sementara. Jika memuat gagal, klik retry akan memanggil ulang fungsi load. Letakkan fungsi cleanup sub-view ke dalam `un_li` yang sama agar dilepaskan bersamaan saat keluar halaman. Jika tidak perlu membaca cache secara sinkron, gunakan langsung `lazySlot(host, un_li, load, render)`.

## Muat secara Paralel

`lazyGroup(host, un_li, load_li, render)` memanggil semua fungsi pemuat secara bersamaan dan berbagi satu indikator pemuatan. Setelah semua hasil siap, `render` menerima array hasil sesuai urutan aslinya. Jika semua fungsi pemuat mengembalikan nilai secara sinkron, rendering dilakukan langsung. Jika salah satu item gagal, seluruh grup dapat dicoba ulang. Digabungkan dengan [loadCached](../preload/), hasil yang sudah berhasil dapat digunakan kembali. Setelah di-unmount, hasil yang datang terlambat akan diabaikan.

Parameter opsional terakhir `progress` pada `lazyCached` dan `lazySlot` secara default bernilai `true`. Untuk konten tambahan yang tidak memengaruhi operasi utama, dapat mengirimkan `false` untuk menghilangkan indikator pemuatan; tombol coba ulang tetap ditampilkan saat terjadi kegagalan.
