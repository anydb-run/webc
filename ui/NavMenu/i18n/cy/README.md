# NavMenu Meni nawigacyn uchaf ymatebol

Ar ddesg, dangosir dolennau llywio capsŵl gwydr annibynnol yn llorweddol (ailddefnyddio `.BtnP` o `Btn`, yr un uchder a'r un deimlad â `.BtnC` ar y dde, yr eitem bresennol `.A` wedi'i nodi gan gysgod mewnol); pan fydd lled y golygfa `<= 700px`, tynnir yn awtomatig i fwrdd burger crwn, a chlic arno'n agor y ddurwch ochr `ui/Side` ar gyfer llywio; cefnoga hefyd restr o ddolenau HTML `<a>` wedi'u trin yn statig gydag ychwanad cynraddol.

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

- Ar ddesg, mae `.NavList > .NavLink.BtnP` a'r ddurwch symudol `.NavDrawer > .NavLink` yn rhannu'r un cyflwr.
- Ar ddesg, mae arddull y ddolenau'n dod yn gyfan gwbl o `.BtnP`, heb ffram ychwanegol; mae'r ymyl chwith ar yr un llinell â chynnwys y dudalen `.PageW`, heb angen cywiriad ymyl negyddol.
- Mae'n cefnogi cynhyrchu uniongyrchol drwy SSG rhagosod a rhagosod ar y cleient gwe
