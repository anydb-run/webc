# Efnis- og yfirlitsleiðsögn í grein

Hliðarefnisyfirlitshlutur á hægri hlið sem samfestir `Menu` og `scrollSpy`. Styrkir sjálfvirka skönnun fyrirsagna með `id` úr greinarmótunareiningu, undirstrikingu við skruna og beina vökvaning stöðugs SSG-efnisyfirlits.

## Notkunardæmi

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Sjálfvirk skönnun og myndun í CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Efnisyfirlit', article_el)

// Stöðug vökvaning í SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Stikar og útfærslur

- Sjálfgefna útfærslan `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` getur verið mótunareining eða `[[label, id, level], ...]` og skilar `[setSource, setTitle, unmount]`
- Nafngreinda útfærslan `tocHydrate(root, scroll_view = window, offset = 110)`: tekur yfir stöðugt mynduð `.Menu.Toc` hnúta og tengir skruna með undirstrikingu, skilar afmáunarfalli
