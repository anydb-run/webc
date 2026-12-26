# Navigačná časová os s ročníkovými dátumovými kartami

Zoznam dátových kariet zoskupených podľa roka, určený pre zoznam blogových článkov a verzné denníky; na stolných zariadeniach sa zobrazuje ako pripevnený bočný panel, na úzkych obrazovkách (`<= 860px`) sa prechádza na bežný zoznam s plnou šírkou stránky; podporuje CSR renderovanie aj statickú hydratáciu SSG.

## Kľúčové body integrácie

Časová os používa zoznam skupín ako zdroj údajov. Po odoslaní `onPick(href, name)` prevezme aplikácia presmerovanie. `init(title, group_li)` synchronizovane aktualizuje nadpis, ročné skupiny a celkový počet. `setActive(indexOrHref)` aktualizuje iba aktuálnu položku. Statická stránka musí iba zavolať `timelineHydrate(root)`, aby prevzala filtrovanie podľa tagov.

## Príklad použitia

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Vydanie enginu', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Postupná hydratácia statického DOM (pripojenie rozsúvacieho menu s tagmi)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametre a exporty

- `Timeline(dom, onPick = null, extraRender = null)` vracia `[init, setActive, unmount]`.
- `init(title, group_li)` aktualizuje nadpis, skupiny a počet položiek. Každá skupina má tvar `[rok, zoznam článkov]` a každý článok `[názov, dátum, odkaz, či je vybratý, dátum v tvare ISO]`. Odkaz má predvolene hodnotu prázdny reťazec, vybratie predvolene hodnotu false a pri vynechaní dátumu v tvare ISO sa použije zobrazovaný text dátumu.
- `setActive(indexOrHref)` aktualizuje aktuálnu položku podľa indexu začínajúceho nulou alebo adresy odkazu. Ak je odoslaný `onPick(href, name)`, kliknutie na kartu zabráni natívnemu presmerovaniu a vyvolá spätné volanie. Po jeho dokončení rozhodne aplikácia o navigácii.
- `extraRender(act)` pri prvom namontovaní prijme uzol oblasti s ovládacími prvkami, kam možno pridať tlačidlá alebo komponenty, a vráti funkciu na ich vyčistenie.
- Názvový export `timelineHydrate(root)` hydratuje rolovací zoznam `.TagFilter` vygenerovaný priamo serverom na `ui/TagFilter`, skryje karty, ktoré sa nezhodujú s tagom, aj karty s prázdnym rokom, a vráti funkciu na odmontovanie.
