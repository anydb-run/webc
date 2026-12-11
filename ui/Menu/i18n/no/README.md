# Takmontert navigasjonsmeny med matt sidepanel

Sömløst tak- og sidepanel i flytende glass (uten ytre skygge) som ved hjelp av `var(--nav-top, 68px)` glatt synkroniserer posisjonering og begrenser den synlige høyden når den øvre navigasjonslinjen foldes sammen eller vises. Panelet har innebygd tittelavskiller, flernivåindentering (`.L3`) og en blå venstreindikator for den aktive tilstanden. Det støtter dynamisk CSR-gjengivelse og gradvis hydrering med SSG.

## Bruksempel

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentasjon',
  [
    ['Kom i gang raskt', '#start', true],
    ['Mappestruktur', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progressivt hydrert statisk gjengitt DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametere og eksport

- Standardeksport `Menu(dom, title, item_li, onPick)`: Postene spesifiseres som `[label, href, active, level]`, og returnerer `{ setItems, setActive, setTitle, unmount }`
- Navngitt eksport `menuHydrate(root, onPick)`: Tar direkte over den forhåndsgjengitte `.Menu`-noden og returnerer `[setActive, unmount]`
