# Matowy, przypięty do góry pasek nawigacji bocznej

Płynna szklana górna i boczna nawigacja bez cieni zewnętrznych, której pozycjonowanie i ograniczenie wysokości obszaru widoczności płynnie synchronizuje się z górnym paskiem nawigacyjnym za pomocą `var(--nav-top, 68px)`; zawiera wbudowaną linię podziału tytułu, wielopoziomowe wcięcie (`.L3`) oraz niebieski wskaźnik po lewej stronie dla bieżącego stanu, z obsługą dynamicznego renderowania CSR i progresywnej hydratacji SSG.

## Przykład użycia

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentacja',
  [
    ['Szybki start', '#start', true],
    ['Struktura katalogów', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Stopniowe hydratowanie statycznie wyrenderowanego DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametry i eksporty

- Eksport domyślny `Menu(dom, title, item_li, onPick)` – elementy to `[label, href, active, level]`, zwraca `{ setItems, setActive, setTitle, unmount }`
- Eksport nazwany `menuHydrate(root, onPick)` – bezpośrednio przejmuje wstępnie wyrenderowany węzeł `.Menu`, zwraca `[setActive, unmount]`
