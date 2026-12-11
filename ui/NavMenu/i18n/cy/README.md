# NavMenu Meni nawigacyn uchaf ymatebol

Ar ddeisciau, dangosir dolenni nawigacyn mewn arddull gylchen gwydr yn lorweddol (mae'r eitem weithredol ar hyn o bryd yn cael arwyddo â dwy linell `.A`); pan fydd lled y ffenestr `<= 700px`, mae'n plygu'n awtomatig i fwrdd burger crwn, a phan fydd yn cael ei glicio, mae'n agor y drôr ochr `ui/Side`. Mae hefyd yn cefnodi rhestr o ddolenni HTML `<a>` sy'n cael eu hidreiddio'n raddol ar gyfer rhagosod statig。

## Defnydd

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Rhagosod ar y cleient
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Tudalen gartref', '/zh/', true],
    ['Dogfennau', '/zh/doc/dev', false],
    ['Cydrannau', '/zh/ui/', false]
  ],
  document.body
)

// Hidreiddiad graddol SSG statig (cadw tagiau `<a>` a gynhyrchir yn uniongyrchol ar gyfer SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Nodweddion

- Mae `.NavList > .NavLink` ar ddeisciau a `.NavDrawer > .NavLink` yn y drôr symudol yn rhannu'r un cyflwr
- Mae'r cyflwr gweithredol `.A` yn defnyddio gwydr-efelychiad a ffin ddwbl `3px double`
- Mae'n cefnogi cynhyrchu uniongyrchol drwy SSG rhagosod a rhagosod ar y cleient gwe
