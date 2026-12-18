# Meni Llywio Ochr Ffrôg Pinnedig

Panel llyfn o gylchdroi ar ymyl y panel uchaf â gwydr hylifol (heb cysgodion allanol), sy’n cael ei guddio/neu ei ddangos yn llyfn ynghyd â’r bar llywio uchaf drwy `var(--nav-top, 68px)`, gan safleio’n llyfn a chyfyngu ar uchder yr ardal weledol; mae’n cynnwys llinell wahanu teitlau, mewnblaniad aml-lefel (`.L3`) a bar nodi glas ar y chwith ar gyfer y cyflwr presennol, ac yn cefnogi rhagleni ddeinamig CSR a hydradiad graddol SSG.

## Enghraifff o Ddefnydd

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dogfennau',
  [
    ['Dechrau Cyflym', '#start', true],
    ['Strwythur Cynnwys', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// DOM wedi'i raglennu'n statig â hydradiad graddol
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paramedrau ac Allforio

- Allforio rhagosodedig `Menu(dom, title, item_li, onPick)`: mae pob eitem yn `[label, href, active, level]`, ac mae'n dychwelyd `{ setItems, setActive, setTitle, unmount }`
- Allforio enwedig `menuHydrate(root, onPick)`: yn ymgymryd yn uniongyrchol â nôd `.Menu` wedi'i raglennu, yn dychwelyd `[setActive, unmount]`
