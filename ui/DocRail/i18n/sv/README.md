# En fäst sidopanel som anpassar position och höjd efter toppnavigeringen

Lägg till `.DocRail` på sidopanelen så att den placeras bredvid huvudinnehållet. När sidan skrollas stannar sidopanelen under navigeringen, och om innehållet är för långt kan den skrollas oberoende.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` styr fästningspositionen, med 82 px reserverade som standard.
- `--rail-gap` styr den nedre marginalen, med 20 px reserverade som standard. Den maximala höjden minskar dessa två avstånd från `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) och [Timeline](https://webc.site/zh/ui/Timeline) innehåller redan sidopanelstilar. För flerkolumnslayouter kan [DocGrid](https://webc.site/zh/ui/DocGrid) användas i kombination.
