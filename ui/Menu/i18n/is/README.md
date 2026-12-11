# Þekku hliðarstikuvalmynd í frostgleri

Sléttur, fljótandi glerloft- og hliðarstýripanel (án ytri skugga) sem færist slétt saman og birtist ásamt efsta stýriborðinu með `var(--nav-top, 68px)`, tryggir rétta staðsetningu og takmarkar hæð sýnilegs svæðis. Innbyggðir titillskililínur, margstigs innsigli (`.L3`) og blár vinstri ábendingarstrika fyrir núverandi ástand styðja CSR-dynamíska vörpun og SSG-færri hydreringu.

## Notkunardæmi

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Skjöl',
  [
    ['Fljókva upphaf', '#start', true],
    ['Málkassauppbygging', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Stóðlögð DOM-endurgerð með skrefbundinni vatnsbindingu
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Stiklar og útflutningur

- Grunnútflutningur `Menu(dom, title, item_li, onPick)`: atriði á formi `[label, href, active, level]`, skilar `{ setItems, setActive, setTitle, unmount }`
- Nafngreindur útflutningur `menuHydrate(root, onPick)`: tekur beint yfir fyrirfram endurgerða `.Menu`-hnút, skilar `[setActive, unmount]`
