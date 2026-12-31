# Rute klien dan perpindahan halaman

Inisialisasi rute dengan empat fungsi wajib. Setelah mengonfigurasi perilaku opsional, panggil `mount(main)` untuk mengikat kontainer utama dan mulai memblokir tautan internal situs.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Empat fungsi wajib

- `routeParse(pathname, hash)` mengembalikan `[lang, out, hash, canonicalPath?]`, yaitu bahasa, pengidentifikasi halaman, jangkar, dan jalur kanonis.
- `pageLoad(lang, out, signal)` mengambil data halaman dan mengembalikan `[RT_OK, page_li, side_li?]`. Jika halaman tidak ditemukan, mengembalikan `[RT_NOT_FOUND, page_li]`; jika jaringan gagal, mengembalikan `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` memuat modul tampilan, dengan `is_nf` menunjukkan apakah halaman tersebut adalah halaman 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` memasang tampilan dan dapat mengembalikan fungsi pelepasan untuk halaman ini.

## Perilaku opsional

- `setKeepScroll(['ui/index'])` menentukan daftar pengidentifikasi halaman yang posisinya harus diingat. Saat meninggalkan halaman, posisi disimpan berdasarkan jalur dan parameter kueri; saat kembali melalui tautan biasa, posisi dipulihkan segera setelah tampilan dipasang. Untuk tautan dengan jangkar, penargetan ke tujuan diprioritaskan, sedangkan saat browser maju atau mundur, posisi saat meninggalkan halaman tetap dipulihkan.
- `setSkip(prefix_li)` menetapkan awalan jalur yang dilewati. `setHashRoute(true)` digunakan untuk perutean jangkar luring. `setCache(false)` dan `setPrefetch(false)` masing-masing menonaktifkan cache halaman dan prapengambilan saat kursor mengarah.
- `setOnStart(fn)` menjalankan `fn(url)` sebelum permintaan dibuat, dan dapat mengembalikan fungsi untuk menghentikan pemuatan. `setInitialCleanup(fn)` menyediakan logika pelepasan untuk halaman awal.
- `setOnSwap(fn)` menjalankan `fn(page_li, side_li, route_li, is_nf, signal)` sebelum tampilan diganti. `setOnDone(fn)` dijalankan setelah selesai dengan `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` menerima `fn(url, err)`.

## Operasi halaman

`go(url, force?)` memulai navigasi; `curState()` membaca posisi saat ini, dan `cacheClear()` membersihkan cache. Saat meninggalkan aplikasi, panggil `unmount()` untuk menghentikan permintaan yang sedang berlangsung, menghapus pendengar, dan melepaskan halaman saat ini.
