# Komponen halaman error 404

Komponen interaktif hantu kaca cair kecil dengan pesan 404 di tengah, mencakup fitur mata mengikuti kursor, peluncuran laser kemarahan, dan easter egg ledakan serta kemunculan kembali saat diklik, mendukung pengalihan alamat tujuan dan bahasa secara langsung melalui `setHref` dan `$i18n`.

## Poin-poin integrasi

Untuk situs statis, cukup teruskan alamat halaman beranda. Jika aplikasi satu halaman perlu mengambil alih operasi pengembalian, sediakan `onHome(href, event)`. Setelah beralih bahasa, panggil `setHref(next)`; callback akan menerima alamat baru. Saat meninggalkan halaman kesalahan, panggil `unmount()`.

## Contoh penggunaan

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parameter dan nilai kembalian

- `dom`：elemen kontainer tujuan pemasangan
- `home_href`：alamat tautan kembali ke halaman utama, default `'/'`
- `onHome(href, event)`：callback opsional untuk memblokir klik tombol kembali（sering digunakan untuk pengalihan PJAX）
- Nilai kembalian `[setHref, unmount]`：`setHref(next_href)` memperbarui tautan tombol kembali, `unmount()` membersihkan siklus animasi, lapisan laser/kanvas, dan menghancurkan komponen
