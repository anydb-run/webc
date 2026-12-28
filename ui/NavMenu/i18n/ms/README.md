# NavMenu – Menu Navigasi Atasan Responsif

Paparan melintang pada desktop bagi pautan navigasi kapsul kaca yang bebas antara satu sama lain (memulaikan semula `.BtnP` daripada `Btn`, dengan ketinggian dan tekstur yang sama seperti `.BtnC` di sebelah kanan; item semasa `.A` ditandakan dengan bayang lekuk ke dalam), lebar tetingkap `<= 700px` dilipat secara automatik menjadi butang hamburger bulat. Pada klik pertama, navigasi laci sisi `ui/Side` dimuatkan mengikut keperluan, dan ia juga menyokong senarai pautan HTML `<a>` yang dirender secara statik dengan penghidratan progresif.

## Perkara penting integrasi

Panggil `NavMenu(dom, pop_dom?, onPick?)` untuk pemasangan, mengembalikan `[init, setActive, unmount]`. Gunakan `init(items, active?)` untuk menetapkan pautan dan halaman semasa serentak; setiap item hanya memerlukan `[label, href]`. Halaman semasa boleh dihantar sebagai alamat pautan atau indeks bermula dari 0; jika ditinggalkan, pilihan sebelumnya dikekalkan. Untuk menukar halaman semasa secara berasingan, gunakan `setActive(key)`.

Navigasi desktop dan laci mudah alih berkongsi `onPick(href, index, label)` yang pilihan, tanpa perlu nilai pulangan. Selepas fungsi balik dihantar, aplikasi akan mengendalikan peralihan. Untuk navigasi statik, panggil `navMenuHydrate` untuk mengikat pautan sedia ada; semasa nyahpasang, panggil fungsi pembersihan yang dikembalikan.

## Penggunaan

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Paparan klien
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Laman Utama', '/zh/'],
  ['Dokumen', '/zh/doc/dev'],
  ['Komponen', '/zh/ui/']
], '/zh/')

// SSG HTML statik hidrasi progresif (kekalkan tag `<a>` keluaran langsung SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Ciri-ciri

- `.NavList > .NavLink.BtnP` pada desktop dan `.NavDrawer > .NavLink` dalam laci mudah alih berkongsi status yang sama
- Gaya pautan desktop diperoleh sepenuhnya daripada `.BtnP`, tanpa bingkai luar tambahan; tepi kirinya sejajar dengan kandungan halaman `.PageW`, tanpa memerlukan pampasan margin negatif
- Menyokong pra-render SSG serta paparan klien web

## Parameter dan eksport

- Eksport lalai `NavMenu(dom, pop_dom = null, onPick = null)` mengembalikan `[init, setActive, unmount]`. `pop_dom` ialah bekas pemasangan laci mudah alih; jika ditinggalkan, nod akar menu digunakan.
- `init(items, active = pilihan sebelumnya)` menetapkan senarai pautan dan item semasa. Setiap item ialah `[label, href]`; `active` boleh dihantar sebagai alamat pautan atau indeks bermula dari sifar.
- `setActive(indexOrHref)` mengemas kini item semasa dan menutup laci mudah alih. `onPick(href, index, label)` dicetuskan apabila diklik pada desktop atau dalam laci; item semasa telah dikemas kini sebelum pencetusan, dan peralihan asli dihalang.
- Eksport bernama `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: mengambil alih `.NavMenu` yang telah dirender terlebih dahulu; `pop_dom` secara lalai ialah nod akar halaman, mengembalikan fungsi nyahpasang. Jika butang atau senarai tiada, mengembalikan fungsi operasi kosong.
