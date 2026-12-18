# Takmontert navigasjonsmeny med matt sidepanel

Sömlaus inntegert navigasjonspanel i flytande glas for øvst og side (utan ytre skugge), som ved hjelp av `var(--nav-top, 68px)` glatt flyttar posisjon og avgrensar synleg høgd i takt med at den øvste navigasjonslinja blir felta ut/teke inn; innebygde titteladskiljingslinjer, fleirnivåindentering (`.L3`) og ei blå indikatorstolpe til venstre for den aktive tilstanden; støttar dynamisk CSR-avspeling og gradvis hydrering med SSG.

## Bruksempel

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentasjon',
  [
    ['Kom i gang raskt', '#start', true],
    ['Innhaldsfortegning', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Statisk avspelt DOM med gradvis hydrering
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrar og eksport

- Standardeksporten er `Menu(dom, title, item_li, onPick)`: Postane er meint som `[label, href, active, level]`, og funksjonen returnerer `{ setItems, setActive, setTitle, unmount }`
- Namngjeven eksport er `menuHydrate(root, onPick)`: Tek direkte over den førehandsavspelte `.Menu`-noden og returnerer `[setActive, unmount]`
