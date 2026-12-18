# Efnis- og yfirlitsleiðsögn í grein

Hliðarefnisyfirlitshlutur á hægri hlið sem samfestir `Menu` og `scrollSpy`. Styrkir sjálfvirka skönnun fyrirsagna með `id` úr greinarmótunareiningu, undirstrikingu við skruna og beina vökvaning stöðugs SSG-efnisyfirlits.

## Notkunardæmi

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Sjálfvirk skönnun og myndun í CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Efnisyfirlit', spyScan(article_el))

// Stöðug vökvaning í SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Stikar og útfærslur

- Sjálfgefinn útflutningur `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` er fastur sem `[[id, label, level, el?], ...]` fylki, í samræmi við úttak `spyScan`, og skilar `[setSource, setTitle, unmount]`; ef þarf að skanna úr ílátinu, þarf fyrst að kalla `spyScan(container)`
- Nafngreinda útfærslan `tocHydrate(root, scroll_view = window, offset = 110)`: tekur yfir stöðugt mynduð `.Menu.Toc` hnúta og tengir skruna með undirstrikingu, skilar afmáunarfalli
