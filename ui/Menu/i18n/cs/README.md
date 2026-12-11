# Stropní matný boční navigační panel

Bezšvový stropní navigační panel s tekutým sklem (bez vnějšího stínu), který se díky `var(--nav-top, 68px)` plynule posouvá a mění výšku viditelné oblasti spolu se stahováním či zobrazováním horního navigačního panelu. Obsahuje oddělovací čáru nadpisů, víceúrovňové odsazení (`.L3`) a modrou indikační čásku vlevo pro aktuální stav. Podporuje dynamické vykreslování CSR a progresivní hydrataci SSG.

## Příklad použití

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentace',
  [
    ['Rychlý start', '#start', true],
    ['Struktura katalogu', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progresivně hydratovaný staticky vykreslený DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametry a exporty

- Výchozí export `Menu(dom, title, item_li, onPick)`: položka je ve tvaru `[label, href, active, level]`, vrací `{ setItems, setActive, setTitle, unmount }`
- Názevovaný export `menuHydrate(root, onPick)`: přímo převezme předvykreslený uzel `.Menu` a vrátí `[setActive, unmount]`
