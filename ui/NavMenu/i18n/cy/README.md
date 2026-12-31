# NavMenu Meni nawigacyn uchaf ymatebol

Ar ddyfais ddesgtop, dangosir dolenau llywio capswl gwydr annibynnol ar ei gilydd yn llorweddol (gan ail-ddefnyddio `.BtnP` o `Btn`, yr un uchder a theimlad â `.BtnC` ar y dde, gyda'r elfen bresennol `.A` wedi'i nodi â chysgod mewnol); pan fydd lled y ffenestr yn `<= 700px`, tynnir yn awtomatig i fwrdd burger crwn, ac ar y clic cyntaf llwythir y ddewislen ochr `ui/Side` pan fo angen, wrth gefn cefnogir rhestr ddolenau HTML `<a>` a rennir yn statig gyda hydradiad graddol.

## Pwyntiau integreiddio

Galwch `NavMenu(dom, pop_dom?, onPick?)` i'w gysylltu; mae'n dychwelyd `[init, setActive, unmount]`. Defnyddiwch `init(items, active?)` i osod y dolenau a'r dudalen bresennol ar yr un pryd; dim ond `[label, href]` sydd angen i bob elfen. Gall y dudalen bresennol fod yn gyfeiriad dolen neu'n fynegai sy'n dechrau o 0; os caiff ei hepgor, defnyddir y dewis diwethaf. I newid y dudalen bresennol ar ei phen ei hun, defnyddiwch `setActive(key)`.

Mae'r llywio ddesgtop a'r ddewislen symudol yn rhannu'r `onPick(href, index, label)` ddewisol, heb angen gwerth dychwelyd. Pan fydd callback yn cael ei basio, drin y neidio gan yr ap. I llywio statig, galwch `navMenuHydrate` i gysylltu'r dolenau sydd eisoes; wrth dynnu'r cydran, galwch y ffwythiant glanhau a ddychwelir.

## Defnydd

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Rhagosod ar y cleient
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Tudalen gartref', '/zh/'],
  ['Dogfennau', '/zh/doc/dev'],
  ['Cydrannau', '/zh/ui/']
], '/zh/')

// Hidreiddiad graddol SSG statig (cadw tagiau `<a>` a gynhyrchir yn uniongyrchol ar gyfer SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Nodweddion

- Ar ddesg, mae `.NavList > .NavLink.BtnP` a'r ddurwch symudol `.NavDrawer > .NavLink` yn rhannu'r un cyflwr.
- Ar ddesg, mae arddull y ddolenau'n dod yn gyfan gwbl o `.BtnP`, heb ffram ychwanegol; mae'r ymyl chwith ar yr un llinell â chynnwys y dudalen `.PageW`, heb angen cywiriad ymyl negyddol.
- Mae'n cefnogi cynhyrchu uniongyrchol drwy SSG rhagosod a rhagosod ar y cleient gwe

## Paramedrau ac allforion

- Yr allforiad rhagosodedig yw `NavMenu(dom, pop_dom = null, onPick = null)`, sy'n dychwelyd `[init, setActive, unmount]`. `pop_dom` yw'r cynhwysydd i gysylltu'r ddewislen symudol; os caiff ei hepgor, defnyddir nod craidd y ddewislen.
- `init(items, active = y dewis diwethaf)` yn gosod y rhestr ddolenau a'r elfen bresennol. Mae pob elfen yn `[label, href]`, a gall `active` fod yn gyfeiriad dolen neu'n fynegai sy'n dechrau o sero.
- `setActive(indexOrHref)` yn diweddaru'r elfen bresennol ac yn cau'r ddewislen symudol. `onPick(href, index, label)` yn cael ei ysgogi pan glicir ar y ddesgtop neu yn y ddewislen; cyn ysgogi hynny, mae'r elfen bresennol eisoes wedi'i diweddaru ac mae'r neidio naturiol wedi'i rwystro.
- Allforiad enwedig `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: mae'n ymgymryd â'r `.NavMenu` a rennir ymlaen llaw; `pop_dom` yw nod craidd y dudalen yn ddiofyn, ac mae'n dychwelyd ffwythiant dad-gysylltu. Os nad oes botymau na rhestr, mae'n dychwelyd ffwythiant gwag.
