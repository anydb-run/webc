# NavMenu – Menu Navigasi Atasan Responsif

Di desktop, pautan navigasi kapsul kaca dipaparkan secara mendatar (item aktif semasa mempunyai sorotan sempadan dua garisan `.A`), lebar paparan `<= 700px` akan melipat secara automatik kepada butang hamburger bulat, klik untuk membuka navigasi laci sisi `ui/Side`, serta menyokong senarai pautan HTML `<a>` dengan hidrasi progresif paparan statik.

## Penggunaan

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Paparan klien
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Beranda', '/zh/', true],
    ['Dokumentasi', '/zh/doc/dev', false],
    ['Komponen', '/zh/ui/', false]
  ],
  document.body
)

// SSG HTML statik hidrasi progresif (kekalkan tag `<a>` keluaran langsung SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Ciri-ciri

- .NavList > .NavLink di desktop dan laci mudah alih `.NavDrawer > .NavLink` berkongsi keadaan yang sama
- Keadaan aktif `.A` menggunakan gaya glassmorphism dan sentuhan sempadan `3px double`
- Menyokong pra-render SSG serta paparan klien web
