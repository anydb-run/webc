# Nawigacja osi czasu z kartami dat pogrupowanych według roku

Lista kart dat pogrupowanych według roku, przeznaczona dla listy artykułów blogowych i dziennika zmian wersji. Na pulpicie — przyklejony panel boczny, na wąskich ekranach (`<= 860px`) przechodzi w zwykłą listę o szerokości strony. Obsługuje renderowanie CSR i statyczną hydratację SSG.

## Przykład użycia

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Wydanie silnika', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Progresywna hydratacja statycznego DOM (montaż rozwijanej listy filtrów tagów)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametry i eksporty

- Domyślny eksport `Timeline(dom, title, group_li, onPick, extraRender)`: zwraca `{ setGroups, setActive, setTitle, unmount }`
- Eksport nazwany `timelineHydrate(root)`: hydratuje rozwijane menu `.TagFilter` wygenerowane przez SSR do `ui/TagFilter`, ukrywa karty niezgodne z `data-tag` oraz puste lata, zwraca funkcję odinstalowującą
