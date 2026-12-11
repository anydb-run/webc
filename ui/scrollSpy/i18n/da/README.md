# Rulningsanker med automatisk markering

Lysvægt, ren JS-rullelytter, der i realtid beregner indekset for den aktuelle overskrift i viewporten eller rullebeholderen og driver automatisk markering i sidebjælkens indholdsfortegnelse; leverer desuden værktøjet `spyScan` til automatisk scanning af overskrifter.

## Brugseksempel

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametre og eksport

- Standardeksporten `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: Lytter til rullehændelser i `scroll_view` og kalder `onActive(idx, el)`, når det aktive elements indeks ændres; returnerer oprydningsfunktionen `unmount()`
- Navngiven eksport `spyScan(container, sel = 'h2[id], h3[id]')`: Scanner overskriftselementer med `id` i beholderen og returnerer `[[id, text, level, el], ...]`
