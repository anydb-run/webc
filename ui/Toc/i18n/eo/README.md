# Navigado per artikola enhavtabelo

Dekstre flotanta enhavtabela komponanto bazita sur la kombino de `Menu` kaj `scrollSpy`, kiu subtenas aŭtomatan skanadon de titoloj kun `id` el la artikola ujo, elstariĝon ligitan al rulado, kaj rektan hidratigon de SSG statika enhavtabelo.

## Ekzemplo de uzo

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Aŭtomata skanado kaj rendado en CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Kontenularo', spyScan(article_el))

// Statika hidratigo en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametroj kaj eksportoj

- La defaŭlta eksporto `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` estas fiksa kiel masivo `[[id, label, level, el?], ...]`, kongrua kun la eligo de `spyScan`, kaj revenas `[setSource, setTitle, unmount]`; se necesas skani el ujo, unue alvoku `spyScan(container)`
- La nomita eksporto `tocHydrate(root, scroll_view = window, offset = 110)`: ĝi transprenas la statike renditan nodon `.Menu.Toc` kaj ligas rulan elstariĝon, revenigante malmuntan funkcion
