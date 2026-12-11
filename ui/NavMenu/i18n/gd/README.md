# NavMenu — clàr-taice ceann-bhàrr freagairteach

Air deasg, thèid ceanglaichean-taice ann an cruth capsail ghlainne a shealltainn gu còmhnard (tha sgeadachadh dà-shreathach `.A` air an roghainn ghnìomhach an-dràsta); nuair a bhios leud an t-sgrìn `<= 700px`, thèid iad a phasgadh gu putan-burgair cruinn. Nuair a chleachdar e, nochdaidh an drathair-taobh `ui/Side`. Tha e cuideachd a' toirt taic do liostaichean ceanglaichean HTML `<a>` le hydrateachadh mean air mhean bho thùs staitigeach.

## Cleachdadh

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Riendachadh air an neach-cleachdaiche
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Dachaigh', '/zh/', true],
    ['Dòchaidean', '/zh/doc/dev', false],
    ['Co-phàirtean', '/zh/ui/', false]
  ],
  document.body
)

// Hydrateachadh mean air mhean HTML staitigeach SSG (cum na leubailean `<a>` airson SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Feartan

- Air deasg `.NavList > .NavLink` agus sa dhrathair-taobh a' ghuthain `.NavDrawer > .NavLink`, tha iad a' roinn an aon staid
- Tha an staid ghnìomhach `.A` a' cleachdadh coltas glainne agus teacsa dà-ìre `3px double`
- Tha e a' toirt taic do thoradh ro-riodhte SSG agus riendachadh neach-cleachdaiche Web
