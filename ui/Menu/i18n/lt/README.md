# Lubinis matinis šoninės juostos naršymo meniu

Sklandžiai veikiantis skysto stiklo lubinis šoninis navigacijos skydelis (be išorinio šešėlio), per `var(--nav-top, 68px)` sklandžiai prisitaikantis prie viršutinės navigacijos juostos, kai ji slepiama arba rodoma, nustatantis poziciją ir apribodamas matomos srities aukštį. Jame integruota pavadinimų skiriamoji linija, kelių lygių įtraukos (`.L3`) ir kairėje esanti mėlyna žyma, rodanti dabartinę būseną. Palaikomas dinaminis CSR atvaizdavimas ir progresyvi SSG hidratacija.

## Naudojimo pavyzdys

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentacija',
  [
    ['Pradžia', '#start', true],
    ['Struktūra', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progresyviąja hidratacija atvaizduojamas statinis DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrai ir eksportas

- Numatytasis eksportas `Menu(dom, title, item_li, onPick)`: elementas nusakomas kaip `[label, href, active, level]`, grąžinamas `{ setItems, setActive, setTitle, unmount }`
- Vardinis eksportas `menuHydrate(root, onPick)`: tiesiogiai perima iš anksto atvaizduotą `.Menu` mazgą, grąžinamas `[setActive, unmount]`
