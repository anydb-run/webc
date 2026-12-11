# Nawigacja osi czasu z kartami dat pogrupowanych według roku

Przyczepna nawigacja osi czasu z latami dla list wpisów blogowych i dzienników wersji. Na desktopie karty w stylu płynnego szkła bez cieni, z ramką zaznaczenia `3px double`; na mobile (`<= 860px`) zwijają się do poziomej szyny przylegającej do krawędzi z wysuwanym panelem archiwum `Side`. Obsługuje renderowanie CSR i statyczną hydratację SSG.

## Przykład użycia

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Wydanie silnika', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Progresywna hydratacja statycznego DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametry i eksporty

- Domyślny eksport `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` zwraca `{ setGroups, setActive, setTitle, unmount }`
- Eksport nazwany `timelineHydrate(root, pop_dom, onPick)` wyśrodkowuje podświetloną kartę na mobile i podpiina panel archiwum do przycisku wyzwalającego; zwraca funkcję odinstalowującą
