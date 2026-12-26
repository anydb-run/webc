# Stropní matný boční navigační panel

Bezšvový stropní navigační panel s tekutým sklem (bez vnějšího stínu), který se díky `var(--nav-top, 68px)` plynule posouvá a mění výšku viditelné oblasti spolu se stahováním či zobrazováním horního navigačního panelu. Obsahuje oddělovací čáru nadpisů, víceúrovňové odsazení (`.L3`) a modrou indikační čásku vlevo pro aktuální stav. Podporuje dynamické vykreslování CSR a progresivní hydrataci SSG.

## Klíčové body integrace

Předáním seznamu `[label, href, active, level]` se zachová původní chování odkazů. Pro interní navigaci předávejte `onPick(href, index, label)`; vybraná položka se aktualizuje jako první. Stávající statické nabídky lze přímo propojit pomocí `menuHydrate`. Při odmontování zavolejte odpovídající vyčišťovací funkci.

## Příklad použití

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentace', [
  ['Rychlý start', '#start', true],
  ['Struktura katalogu', '#tree', false, 3]
])

// Progresivně hydratovaný staticky vykreslený DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametry a exporty

- `Menu(dom, onPick = null, cls = '')` připojí boční panel a vrátí `{ root, init, setActive, unmount }`. `cls` se přidá ke třídě kořenového uzlu.
- `init(title, item_li)` synchronně aktualizuje nadpis a seznam odkazů. Každá položka má tvar `[label, href, active?, level?]`; je-li `level` větší než 2, použijí se třídy odsazení jako `.L3`. Při vynechání se položka zpracuje jako položka první úrovně. Je-li nadpis prázdný řetězec, skryje se panel s nadpisem.
- `setActive(indexOrHref)` aktualizuje aktivní položku podle indexu (začínajícího nulou) nebo adresy odkazu a posune zobrazení tak, aby byla položka viditelná.
- Po předání `onPick(href, index, label)` se před kliknutím na odkaz aktualizuje aktivní položka, zabrání se původnímu přesměrování a zavolá se zpětné volání. Po jeho návratu o navigaci rozhoduje aplikace.
- Pojmenovaný export `menuHydrate(root, onPick = null)`: přímo převezme předvygenerovaný uzel `.Menu` a vrátí `[setActive, unmount]`. Chybí-li uzlu `.MenuList`, vrátí se funkce prázdné operace.
