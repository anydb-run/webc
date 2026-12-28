# Navigace v obsahu článku

Komponenta plovoucího obsahu na pravé straně založená na kombinaci `Menu` a `scrollSpy`. Automaticky skenuje nadpisy s atributem `id` v kontejneru článku, synchronizuje zvýraznění při posouvání a umožňuje přímou hydrataci statického obsahu při SSG.

## Klíčové body integrace

Nejprve namontujte hlavní obsah a poté předejte výsledek `spyScan(article)` do složky. Po přepnutí článku zavolejte `init(title, src)`; komponenta nahradí staré posluchače posouvání. Při použití vlastního kontejneru pro posouvání předávejte tentýž kontejner do složky. Při odmontování zavolejte `unmount()`.

## Příklad použití

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatické skenování a vykreslení při CSR
const [init, unmount] = Toc(aside)
init('Složka', spyScan(article_el))

// Hydratace statického obsahu při SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametry a exporty

- `Toc(dom, scroll_view = window, offset = 110)` vrací `[init, unmount]`.
- `init(title, src)` synchronně aktualizuje název i složku. `src` je pole ve tvaru `[[id, label, level, el?], ...]`, které odpovídá výstupu `spyScan`.
- Názevovaný export `tocHydrate(root, scroll_view = window, offset = 110)`: Přebírá staticky vykreslené uzly `.Menu.Toc`, naváže zvýraznění při posouvání a vrací funkci pro odinstalaci.
