# Rulningsanker med automatisk markering

Lysvægt, ren JS-rullelytter, der i realtid beregner indekset for den aktuelle overskrift i viewporten eller rullebeholderen og driver automatisk markering i sidebjælkens indholdsfortegnelse; leverer desuden værktøjet `spyScan` til automatisk scanning af overskrifter.

## Adgangspunkter

Overfør titelknuder i læseorden samt `onActive(index, el)`. Ved binding synkroniseres det aktuelle element øjeblikkeligt; efterfølgende kaldes callback-funktionen kun, når det aktive element skifter. Efter genopbygning af brødteksten fjernes den gamle lytter først, hvorefter bindingen gentages med den nye titelliste.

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

- Standardeksport `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` er fastsat som elementarray, lytter på `scroll_view`-scrollhændelse, og når det ramte elements index ændres, udføres callback `onActive(idx, el)`, returnerer rydderfunktionen `unmount()`
- Navngiven eksport `spyScan(container, sel = 'h2[id], h3[id]')`: Scanner overskriftselementer med `id` i beholderen og returnerer `[[id, text, level, el], ...]`
