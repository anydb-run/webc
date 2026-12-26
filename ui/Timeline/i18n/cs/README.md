# Navigační časová osa s kartami dat srovanými podle let

Seznam karet s daty seskupených podle roku pro výpis blogových článků a verzijní protokoly; na plochých zařízeních se zobrazuje jako přichycený postranní panel, na úzkých obrazovkách (`<= 860px`) se degraduje na běžný seznam o šířce stránky. Podporuje renderování CSR i statickou hydrataci SSG.

## Klíčové body integrace

Časová osa používá seznam skupin jako zdroj dat. Po předání `onPick(href, name)` zpracuje přesměrování aplikace. `init(title, group_li)` synchronně aktualizuje název, skupiny ročníků a celkový počet. `setActive(indexOrHref)` aktualizuje pouze aktuální položku. Statická stránka stačí zavolat `timelineHydrate(root)`, aby převzala filtrování podle štítků.

## Příklad použití

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Vydání enginu', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Progresivní hydratace statického DOM (rozbalovací filtr podle tagů)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametry a exporty

- `Timeline(dom, onPick = null, extraRender = null)` vrací `[init, setActive, unmount]`.
- `init(title, group_li)` aktualizuje název, skupiny a počet položek. Každá skupina má tvar `[rok, seznam článků]` a každý článek `[název, datum, odkaz, zda je vybrán, datum ve formátu ISO]`. Odkaz má výchozí hodnotu prázdný řetězec, výběr výchoze není nastaven a při vynechání data ISO se použije zobrazený text data.
- `setActive(indexOrHref)` aktualizuje aktuální položku podle indexu začínajícího nulou nebo podle adresy odkazu. Po předání `onPick(href, name)` kliknutí na kartu zabrání původnímu přesměrování a zavolá zpětné volání; po jeho dokončení rozhodne aplikace o navigaci.
- `extraRender(act)` při prvním namontování přijme uzel oblasti ovládacích prvků, kam lze přidat tlačítka nebo komponenty, a vrátí funkci pro jejich vyčištění.
- Název exportu `timelineHydrate(root)`: hydratuje rozevírací nabídku `.TagFilter` vyrenderovanou přímo serverem na `ui/TagFilter`, podle atributu `data-tag` karet skryje nesouladné karty a prázdné ročníky a vrátí funkci pro odinstalaci.
