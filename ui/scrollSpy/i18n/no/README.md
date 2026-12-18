# Sporring av markering ved rulling til ankerpunkter

Lett, ren JS-rullelytter som i sanntid beregner indeksen til overskriften som for øyeblikket leses i visningsvinduet eller rullebeholderen, og driver automatisk markering av sideinnholdsfortegnelsen; tilbyr også verktøyet for automatisk skanning av overskrifter `spyScan`.

## Bruksempel

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametere og eksporter

- Standardutgang `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` er fast et elementarray, lytter til rullehendelser fra `scroll_view`, og når indeksen til det treffende elementet endres, kalles `onActive(idx, el)` tilbake. Returnerer opprydningsfunksjonen `unmount()`.
- Navngitt eksport `spyScan(container, sel = 'h2[id], h3[id]')`: skanner overskriftselementer med `id` i beholderen og returnerer `[[id, text, level, el], ...]`
