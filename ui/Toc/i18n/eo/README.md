# Navigado per artikola enhavtabelo

Dekstre flotanta enhavtabela komponanto bazita sur la kombino de `Menu` kaj `scrollSpy`, kiu subtenas aŭtomatan skanadon de titoloj kun `id` el la artikola ujo, elstariĝon ligitan al rulado, kaj rektan hidratigon de SSG statika enhavtabelo.

## Ĉefaj punktoj de integriĝo

Unue montu la ĉefan enhavon, poste pasigu la rezulton de `spyScan(article)` al la enhavlisto. Post ŝanĝo de la artikolo, voku `init(title, src)`; la komponanto anstataŭigos la malnovan rulan aŭskultanton. Se vi uzas propran rulan ujon, pasigu tiun saman ujon al la enhavlisto. Ĉe malmontado, voku `unmount()`.

## Ekzemplo de uzo

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Aŭtomata skanado kaj rendado en CSR
const [init, unmount] = Toc(aside)
init('Enhavlisto', spyScan(article_el))

// Statika hidratigo en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametroj kaj eksportoj

- `Toc(dom, scroll_view = window, offset = 110)` redonas `[init, unmount]`.
- `init(title, src)` sinkrone ĝisdatigas la titolon kaj la enhavliston. `src` estas tabelo `[[id, label, level, el?], ...]`, kongrua kun la eligo de `spyScan`.
- La nomita eksporto `tocHydrate(root, scroll_view = window, offset = 110)`: ĝi transprenas la statike renditan nodon `.Menu.Toc` kaj ligas rulan elstariĝon, revenigante malmuntan funkcion
