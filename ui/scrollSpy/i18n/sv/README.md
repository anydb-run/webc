# Spårning av markerade ankare vid skrollning

Lättvikts-lyssnare i ren JS som i realtid beräknar indexet för den rubrik som för närvarande läses inom viewporten eller en skrollbar behållare, och driver automatisk markering av innehållsförteckningen i sidofältet; tillhandahåller även verktyget `spyScan` för automatisk skanning av rubriker.

## Nyckelpunkter för anslutning

Skicka in titelnoder i läseordning samt `onActive(index, el)`. Vid bindning synkroniseras det aktuella elementet omedelbart, och därefter anropas callbacken endast när det träffade elementet ändras. Efter att huvudtexten har återskapats tas den gamla lyssnaren bort först och sedan binds den nya titellistan.

## Användningsexempel

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametrar och export

- Standardexporterar `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` där `target_li` är en fast array av element, lyssnar på scrollhändelser i `scroll_view` och anropar `onActive(idx, el)` när indexet för det matchande elementet ändras. Returnerar rensningsfunktionen `unmount()`.
- Namngiven export `spyScan(container, sel = 'h2[id], h3[id]')`: skannar rubrikelement med `id` i behållaren och returnerar `[[id, text, level, el], ...]`
