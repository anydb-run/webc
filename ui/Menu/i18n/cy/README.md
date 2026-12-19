# Meni Llywio Ochr Ffrôg Pinnedig

Panel llyfn o gylchdroi ar ymyl y panel uchaf â gwydr hylifol (heb cysgodion allanol), sy’n cael ei guddio/neu ei ddangos yn llyfn ynghyd â’r bar llywio uchaf drwy `var(--nav-top, 68px)`, gan safleio’n llyfn a chyfyngu ar uchder yr ardal weledol; mae’n cynnwys llinell wahanu teitlau, mewnblaniad aml-lefel (`.L3`) a bar nodi glas ar y chwith ar gyfer y cyflwr presennol, ac yn cefnogi rhagleni ddeinamig CSR a hydradiad graddol SSG.

## Pwyntiau cysylltu

Gosodwch restr `[label, href, active, level]` i gadw ymddygiad gwreiddiol y ddolen. Pan fo angen llywio mewnol, anfonwch `onPick(href, index, label)`; diweddarir yr eitem ddewisiedig yn gyntaf. Gallwch ddefnyddio `menuHydrate` yn uniongyrchol i gysylltu â chasgliadau statig presennol. Wrth ddadgosod, galwch y ffwythiant glanhau cyfatebol.

## Enghraifff o Ddefnydd

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Ddogfen', [
  ['Dechrau Cyflym', '#start', true],
  ['Strwythur Cynnwys', '#tree', false, 3]
])

// DOM wedi'i raglennu'n statig â hydradiad graddol
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paramedrau ac Allforio

- `Menu(dom, onPick = null, cls = '')` mowntia'r bar ochr ac yn dychwelyd `{ root, init, setActive, unmount }`. Ychwanegir `cls` at enwau dosbarth y nod craidd.
- `init(title, item_li)` diweddarir y teitl a'r rhestr ddolen yn gydamserol. Mae pob eitem yn `[label, href, active?, level?]`; os yw `level` yn fwy na 2, defnyddir dosbarthiau mewnlifo fel `.L3`; os caiff ei hepgor, caiff ei thrin fel eitem lefel un. Os yw'r teitl yn gwyddor gwag, cuddir y bar teitl.
- `setActive(indexOrHref)` diweddarir yr eitem gyfredol yn ôl y mynegai sy'n dechrau o sero neu'r cyfeiriad dolen, ac yna sgroli i'w gweld.
- Ar ôl anfon `onPick(href, index, label)`, cyn clicio ar ddolen, diweddarir yr eitem gyfredol, atalir y trosglwyddiad gwreiddiol a galwir y ffwythiant adglicio; ar ôl i'r adgliciad ddychwelyd, penderfynir y llywio gan yr ap.
- Allforio enwedig `menuHydrate(root, onPick = null)`: mae'n ymgymryd yn uniongyrchol â'r nod `.Menu` a raglennwyd ac yn dychwelyd `[setActive, unmount]`. Os nad oes `.MenuList` yn y nod, dychwelir ffwythiant gweithrediad gwag.
