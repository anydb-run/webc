# Efnis- og yfirlitsleiðsögn í grein

Hliðarefnisyfirlitshlutur á hægri hlið sem samfestir `Menu` og `scrollSpy`. Styrkir sjálfvirka skönnun fyrirsagna með `id` úr greinarmótunareiningu, undirstrikingu við skruna og beina vökvaning stöðugs SSG-efnisyfirlits.

## Lykilatriði tengingar

Fyrst skal festa meginmálið, en síðan skal afhenda niðurstöðu `spyScan(article)` efnisyfirlitinu. Eftir að skipt er um grein skal kalla á `init(title, src)`; íhluturinn kemur þá í stað gamla skrunlestrar. Þegar sérsniðið skrunílát er notað skal afhenda sama ílát efnisyfirlitinu. Við aftengingu skal kalla á `unmount()`.

## Notkunardæmi

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Sjálfvirk skönnun og myndun í CSR
const [init, unmount] = Toc(aside)
init('Efnisyfirlit', spyScan(article_el))

// Stöðug vökvaning í SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Stikar og útfærslur

- `Toc(dom, scroll_view = window, offset = 110)` skilar `[init, unmount]`.
- `init(title, src)` uppfærir titil og efnisyfirlit samstundis. `src` er fylki á forminu `[[id, label, level, el?], ...]`, eins og úttak `spyScan`.
- Nafngreinda útfærslan `tocHydrate(root, scroll_view = window, offset = 110)`: tekur yfir stöðugt mynduð `.Menu.Toc` hnúta og tengir skruna með undirstrikingu, skilar afmáunarfalli
