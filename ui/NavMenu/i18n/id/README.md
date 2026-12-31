# NavMenu Menu navigasi atas responsif

Versi desktop menampilkan tautan navigasi kapsul kaca yang saling independen secara horizontal (memanfaatkan kembali `.BtnP` dari `Btn`, dengan tinggi dan tekstur yang sama seperti `.BtnC` di sebelah kanan; item aktif `.A` ditandai dengan bayangan cekung). Saat lebar viewport `<= 700px`, tampilan otomatis terlipat menjadi tombol hamburger bulat. Pada klik pertama, navigasi laci samping `ui/Side` dimuat sesuai kebutuhan. Fitur ini juga mendukung daftar tautan HTML `<a>` yang dirender secara statis dengan hidrasi bertahap.

## Poin integrasi

Panggil `NavMenu(dom, pop_dom?, onPick?)` untuk memasang, yang mengembalikan `[init, setActive, unmount]`. Gunakan `init(items, active?)` untuk mengatur tautan dan halaman aktif sekaligus; setiap item cukup berupa `[label, href]`. Halaman aktif dapat berupa alamat tautan atau indeks mulai dari 0; jika tidak disertakan, pilihan sebelumnya tetap digunakan. Untuk mengubah halaman aktif secara terpisah, gunakan `setActive(key)`.

Navigasi desktop dan laci seluler sama-sama menggunakan `onPick(href, index, label)` opsional, tanpa perlu mengembalikan nilai. Setelah callback diberikan, aplikasi yang menangani pengalihan. Untuk navigasi statis, panggil `navMenuHydrate` untuk mengikat tautan yang sudah ada; saat melepas komponen, panggil fungsi pembersih yang dikembalikan.

## Penggunaan

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Rendering sisi klien
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Beranda', '/zh/'],
  ['Dokumentasi', '/zh/doc/dev'],
  ['Komponen', '/zh/ui/']
], '/zh/')

// Hydrasi progresif HTML statis SSG (mempertahankan tag <a> untuk SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Fitur

- `.NavList > .NavLink.BtnP` di versi desktop dan `.NavDrawer > .NavLink` di laci versi mobile berbagi status yang sama
- Gaya tautan di versi desktop sepenuhnya berasal dari `.BtnP`, tanpa bingkai tambahan. Tepi kirinya sejajar dengan konten halaman `.PageW`, sehingga tidak perlu kompensasi margin negatif
- Mendukung output langsung pra-render SSG dan rendering sisi klien Web

## Parameter dan ekspor

- Ekspor default `NavMenu(dom, pop_dom = null, onPick = null)` mengembalikan `[init, setActive, unmount]`. `pop_dom` adalah wadah pemasangan laci seluler; jika tidak disertakan, node akar menu akan digunakan.
- `init(items, active = pilihan sebelumnya)` mengatur daftar tautan dan item aktif. Setiap item berbentuk `[label, href]`, dan `active` dapat berupa alamat tautan atau indeks mulai dari 0.
- `setActive(indexOrHref)` memperbarui item aktif dan menutup laci seluler. `onPick(href, index, label)` dipicu saat klik di desktop atau laci; sebelum callback dipanggil, item aktif sudah diperbarui dan pengalihan bawaan telah diblokir.
- Ekspor bernama `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: mengambil alih `.NavMenu` yang telah dirender sebelumnya. `pop_dom` secara default adalah node akar halaman; fungsi ini mengembalikan fungsi pelepasan. Jika tombol atau daftar tidak ada, fungsi no-op akan dikembalikan.
