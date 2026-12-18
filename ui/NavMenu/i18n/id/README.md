# NavMenu Menu navigasi atas responsif

Versi desktop menampilkan tautan navigasi kapsul kaca yang saling independen secara horizontal (menggunakan kembali `.BtnP` dari `Btn`, dengan tinggi dan tekstur yang sama dengan `.BtnC` di sebelah kanan; item aktif `.A` ditandai dengan bayangan cekung). Saat lebar viewport `<= 700px`, otomatis terlipat menjadi tombol hamburger bulat. Saat diklik, memunculkan navigasi laci samping `ui/Side`, sekaligus mendukung daftar tautan HTML `<a>` dengan rendering statis berhidrasi progresif.

## Penggunaan

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Rendering sisi klien
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Beranda', '/zh/', true],
    ['Dokumentasi', '/zh/doc/dev', false],
    ['Komponen', '/zh/ui/', false]
  ],
  document.body
)

// Hydrasi progresif HTML statis SSG (mempertahankan tag <a> untuk SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Fitur

- `.NavList > .NavLink.BtnP` di versi desktop dan `.NavDrawer > .NavLink` di laci versi mobile berbagi status yang sama
- Gaya tautan di versi desktop sepenuhnya berasal dari `.BtnP`, tanpa bingkai tambahan. Tepi kirinya sejajar dengan konten halaman `.PageW`, sehingga tidak perlu kompensasi margin negatif
- Mendukung output langsung pra-render SSG dan rendering sisi klien Web
