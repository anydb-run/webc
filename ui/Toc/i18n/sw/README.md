# Urambishaji wa orodha ya maudhui ya makala

Kijenzi cha orodha ya maudhui kinachoelea upande wa kulia, kitakachotumia muunganisho wa `Menu` na `scrollSpy`, kinachoweza kusanya kiotomatiki vichwa vyenye `id` kutoka kwenye chombo cha makala, kuonyesha vichwa vinavyosogezwa kwa kuunganisha kusogea, na pia kuunda moja kwa moja orodha ya maudhui ya kimiminika ya SSG.

## Mfano wa matumizi

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Uchoraji kiotomatiki wa CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Orodha ya Maudhui', spyScan(article_el))

// Uundaji wa kimiminika wa SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Vigezo na matoleo

- Hutolewa kwa chaguo-msingi `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` ni orodha isiyobadilika ya `[[id, label, level, el?], ...]`, sawa na matokeo ya `spyScan`, hurudisha `[setSource, setTitle, unmount]`; ikiwa unahitaji kuchunguza kutoka kwenye chombo, kwanza ita `spyScan(container)`
- Matoleo ya kijina `tocHydrate(root, scroll_view = window, offset = 110)`: huchukua nodi ya `.Menu.Toc` iliyochorwa kimiminika na kuifungamana na kuonyesha vichwa vinavyosogezwa, halafu hurudisha utendaji wa kuondoa
