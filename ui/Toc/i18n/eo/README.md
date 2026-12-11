# Navigado per artikola enhavtabelo

Dekstre flotanta enhavtabela komponanto bazita sur la kombino de `Menu` kaj `scrollSpy`, kiu subtenas aŭtomatan skanadon de titoloj kun `id` el la artikola ujo, elstariĝon ligitan al rulado, kaj rektan hidratigon de SSG statika enhavtabelo.

## Ekzemplo de uzo

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Aŭtomata skanado kaj rendado en CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Enhavtabelo', article_el)

// Statika hidratigo en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametroj kaj eksportoj

- La defaŭlta eksporto `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` subtenas ujan elementon aŭ `[[label, id, level], ...]`, kaj revenigas `[setSource, setTitle, unmount]`
- La nomita eksporto `tocHydrate(root, scroll_view = window, offset = 110)`: ĝi transprenas la statike renditan nodon `.Menu.Toc` kaj ligas rulan elstariĝon, revenigante malmuntan funkcion
