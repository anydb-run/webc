# Urambishaji wa orodha ya maudhui ya makala

Kijenzi cha orodha ya maudhui kinachoelea upande wa kulia, kitakachotumia muunganisho wa `Menu` na `scrollSpy`, kinachoweza kusanya kiotomatiki vichwa vyenye `id` kutoka kwenye chombo cha makala, kuonyesha vichwa vinavyosogezwa kwa kuunganisha kusogea, na pia kuunda moja kwa moja orodha ya maudhui ya kimiminika ya SSG.

## Vidokezo vya Uunganishaji

Kwanza weka maandishi makuu, kisha tuma matokeo ya `spyScan(article)` kwenye orodha ya yaliyomo. Baada ya kubadilisha makala, ita `init(title, src)`; kipengele kitabadilisha kifuatiliaji cha zamani cha kuteleza. Unapotumia chombo maalum cha kuteleza, tuma chombo hicho hicho kwenye orodha. Wakati wa kuondoa, ita `unmount()`.

## Mfano wa matumizi

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Uchoraji kiotomatiki wa CSR
const [init, unmount] = Toc(aside)
init('Yaliyomo', spyScan(article_el))

// Uundaji wa kimiminika wa SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Vigezo na matoleo

- `Toc(dom, scroll_view = window, offset = 110)` hurudisha `[init, unmount]`.
- `init(title, src)` husasisha kichwa na orodha ya yaliyomo kwa wakati mmoja. `src` ni safu ya `[[id, label, level, el?], ...]`, inayolingana na matokeo ya `spyScan`.
- Matoleo ya kijina `tocHydrate(root, scroll_view = window, offset = 110)`: huchukua nodi ya `.Menu.Toc` iliyochorwa kimiminika na kuifungamana na kuonyesha vichwa vinavyosogezwa, halafu hurudisha utendaji wa kuondoa
