# Pemuatan Modul Asinkron dan Pemuat Coba Ulang

Alat pemasangan sandbox asinkron murni JS, selama pemasangan secara otomatis menampilkan animasi pemuatan [Load](../Load/) berbasis CSS murni, serta menangani pembatalan kontensi, penangkapan kesalahan, dan perenderan tombol coba lagi untuk `import()` dinamis; saat pelepasan, alat ini secara otomatis membersihkan siklus hidup submodul.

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
