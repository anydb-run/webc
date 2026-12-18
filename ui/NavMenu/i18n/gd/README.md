# NavMenu — clàr-taice ceann-bhàrr freagairteach

Air an deasg, nochdaich ceanglaichean seòlaidh mar chhasan glainne neo-eisimeileach ann an sreath chòmhnard (le `.BtnP` bho `Btn` a' toirt a-steach, aig an aon àirde agus aig an aon chòmhdach ris an `.BtnC` air an taobh dheas; comharraich an eileamaid làithreach `.A` le sàil a-steach). Nuair a tha leud an t-sgrìn `<= 700px`, lùb gu putan hamburger cruinn gu fèin-obrachail; nuair a bhriogar, nochd seòladh taobhail `ui/Side`. Tha e cuideachd a' toirt taic do liostaichean ceanglaichean HTML `<a>` a thathar a' renderachadh gu stèidhichte le uisgeachadh mean air mhean.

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

- Air an deasg `.NavList > .NavLink.BtnP` agus ann am bogsa-siùbhlaidh an t-ùrlàir `.NavDrawer > .NavLink` a' roinneadh an aon staid.
- Air an deasg, tha stoidhle nan ceanglaichean a' tighinn gu tur bho `.BtnP`, gun fhrèam a bharrachd; tha an oir chlì aca co-thaobhail ri susbaint na duilleige `.PageW`, chan eil feum air cùl-àirde àicheil airson cothromachadh.
- Tha e a' toirt taic do thoradh ro-riodhte SSG agus riendachadh neach-cleachdaiche Web
