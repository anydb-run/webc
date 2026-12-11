# NavMenu Menu navigasi atas responsif

Di desktop, tautan navigasi kapsul kaca ditampilkan secara horizontal (item aktif saat ini memiliki sorotan garis ganda `.A`), saat lebar viewport `<= 700px` otomatis terlipat menjadi tombol hamburger bulat, dan saat diklik memunculkan laci navigasi samping `ui/Side`, serta mendukung daftar tautan HTML `<a>` dengan hydrasi progresif dan rendering statis.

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

- `.NavList > .NavLink` di desktop dan `.NavDrawer > .NavLink` di laci seluler berbagi status yang sama
- Status aktif `.A` menggunakan efek kaca dan tekstur border ganda `3px double`
- Mendukung output langsung pra-render SSG dan rendering sisi klien Web
