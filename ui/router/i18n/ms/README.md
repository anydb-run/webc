# Penghalaan klien dan penukaran halaman

Mulakan penghalaan dengan empat fungsi yang diperlukan. Selepas mengkonfigurasi tingkah laku pilihan, panggil `mount(main)` untuk mengikat bekas utama dan mula memintas pautan dalam tapak.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Empat fungsi yang diperlukan

- `routeParse(pathname, hash)` mengembalikan `[lang, out, hash, canonicalPath?]`, iaitu bahasa, pengecam halaman, sauh, dan laluan kanonikal secara berturutan.
- `pageLoad(lang, out, signal)` mendapatkan data halaman dan mengembalikan `[RT_OK, page_li, side_li?]`. Jika halaman tidak ditemui, ia mengembalikan `[RT_NOT_FOUND, page_li]`; jika rangkaian gagal, ia mengembalikan `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` memuatkan modul paparan, dengan `is_nf` menandakan sama ada ia halaman 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` memasang paparan dan boleh mengembalikan fungsi nyahpasang untuk halaman ini.

## Tingkah laku pilihan

- `setKeepScroll(['ui/index'])` menentukan senarai pengecam halaman yang kedudukan tatalannya perlu diingati. Apabila meninggalkan halaman, kedudukan disimpan berdasarkan laluan dan parameter pertanyaan; apabila kembali melalui pautan biasa, kedudukan dipulihkan sejurus selepas paparan dipasang. Untuk pautan bersauh, kedudukan sasaran diutamakan, manakala butang maju dan kembali pelayar masih memulihkan kedudukan semasa meninggalkan halaman.
- `setSkip(prefix_li)` menetapkan awalan laluan yang akan dilangkau. `setHashRoute(true)` digunakan untuk penghalaan sauh luar talian. `setCache(false)` dan `setPrefetch(false)` masing-masing mematikan pengecachean halaman dan prapengambilan semasa tetikus dihalakan.
- `setOnStart(fn)` melaksanakan `fn(url)` sebelum permintaan dibuat, dan boleh mengembalikan fungsi untuk menghentikan penunjuk pemuatan. `setInitialCleanup(fn)` menyediakan logik nyahpasang untuk halaman permulaan.
- `setOnSwap(fn)` melaksanakan `fn(page_li, side_li, route_li, is_nf, signal)` sebelum paparan diganti. `setOnDone(fn)` melaksanakan `fn(url, canonicalPath, hash, is_nf)` selepas selesai. `setOnError(fn)` menerima `fn(url, err)`.

## Operasi halaman

`go(url, force?)` memulakan navigasi; `curState()` membaca kedudukan semasa, manakala `cacheClear()` mengosongkan cache. Apabila meninggalkan aplikasi, panggil `unmount()` untuk membatalkan permintaan yang sedang berjalan, membuang pendengar, dan menyahpasang halaman semasa.
