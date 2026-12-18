# NavMenu – Menu Navigasi Atasan Responsif

Pada desktop, pautan navigasi kapsul kaca yang bebas antara satu sama lain dipaparkan secara mendatar (menggunakan semula `.BtnP` daripada `Btn`, sama tinggi dan sama tekstur dengan `.BtnC` di sebelah kanan; item semasa `.A` ditandai dengan bayang lekuk ke dalam). Apabila lebar tetingkap `<= 700px`, ia dilipat secara automatik menjadi butang hamburger bulat; apabila diklik, navigasi laci sisi `ui/Side` akan muncul, dan ia turut menyokong senarai pautan HTML `<a>` yang dipaparkan secara statik dengan penghidratan progresif.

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

- `.NavList > .NavLink.BtnP` pada desktop dan `.NavDrawer > .NavLink` dalam laci mudah alih berkongsi status yang sama
- Gaya pautan desktop diperoleh sepenuhnya daripada `.BtnP`, tanpa bingkai luar tambahan; tepi kirinya sejajar dengan kandungan halaman `.PageW`, tanpa memerlukan pampasan margin negatif
- Menyokong pra-render SSG serta paparan klien web
