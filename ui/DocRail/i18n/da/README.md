# Sticky sidebjælke, der justerer position og højde efter topnavigationen

Tilføj `.DocRail` til sidebjælken og placer den side om side med hovedteksten. Når siden scrolles, bliver sidebjælken ved under navigationen, og hvis indholdet er for langt, kan den scrolles uafhængigt.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` styrer sticky-positionen med et forbehold på 82 px som standard.
- `--rail-gap` styrer bundafstanden med et forbehold på 20 px som standard. Den maksimale højde beregnes ved at fradrække begge afstande fra `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) og [Timeline](https://webc.site/zh/ui/Timeline) indeholder allerede sidebjælke-styles. Flersøjlede layouts kan bruges i kombination med [DocGrid](https://webc.site/zh/ui/DocGrid).
