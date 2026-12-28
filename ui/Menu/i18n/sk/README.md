# Stropné matné bočné navigačné menu

Bezšvíkový stropný bočný navigačný panel s tekutým sklom (bez vonkajšieho tieňa), ktorý sa plynulo posúva a prispôsobuje zobrazeniu spolu s horným navigačným panelom na základe `var(--nav-top, 68px)`, pričom zároveň obmedzuje výšku viditeľnej oblasti. Obsahuje deliacu čiaru nadpisov, viacrovňové odsadenie (`.L3`) a modrú indikačnú čiaru vľavo pre aktuálny stav. Podporuje dynamické vykresľovanie CSR a progresívnu hydratáciu SSG.

## Kľúčové body integrácie

Stačí odovzdať zoznam `[label, href, active, level]`, aby sa zachovalo pôvodné správanie odkazov. Ak potrebujete internú navigáciu, odovzdajte `onPick(href, index, label)`; vybraná položka sa aktualizuje ako prvá. Existujúce statické ponuky možno priamo viazať pomocou `menuHydrate`. Po odinštalovaní zavolajte príslušnú čistiacu funkciu.

## Príklad použitia

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentácia', [
  ['Rýchly štart', '#start', true],
  ['Štruktúra obsahu', '#tree', false, 3]
])

// Progresívna hydratácia staticky vykresleného DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametre a exporty

- `Menu(dom, onPick = null, cls = '')` pripojí bočný panel a vráti `{ root, init, setActive, unmount }`. `cls` sa pridá k triedám koreňového uzla.
- `init(title, item_li)` synchronizovane aktualizuje nadpis aj zoznam odkazov. Každá položka má tvar `[label, href, active?, level?]`; ak je `level` väčší než 2, použijú sa triedy odsadenia ako `.L3`. Ak sa vynechá, spracuje sa ako položka prvej úrovne. Ak je nadpis prázdny reťazec, lišta s nadpisom sa skryje.
- `setActive(indexOrHref)` aktualizuje aktuálnu položku podľa indexu začínajúceho nulou alebo adresy odkazu a posunie zobrazenie tak, aby bola položka viditeľná.
- Po odovzdaní `onPick(href, index, label)` sa pred kliknutím na odkaz aktualizuje aktuálna položka, zabráni sa pôvodnému preskoku a zavolá sa spätné volanie. Po jeho návrate rozhoduje aplikácia o navigácii.
- Názvový export `menuHydrate(root, onPick = null)` priamo prevezme vopred vykreslený uzol `.Menu` a vráti `[setActive, unmount]`. Ak uzol nemá `.MenuList`, vráti sa funkcia s prázdny operáciou.
