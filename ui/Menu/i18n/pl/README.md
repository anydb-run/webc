# Matowy, przypięty do góry pasek nawigacji bocznej

Płynna szklana górna i boczna nawigacja bez cieni zewnętrznych, której pozycjonowanie i ograniczenie wysokości obszaru widoczności płynnie synchronizuje się z górnym paskiem nawigacyjnym za pomocą `var(--nav-top, 68px)`; zawiera wbudowaną linię podziału tytułu, wielopoziomowe wcięcie (`.L3`) oraz niebieski wskaźnik po lewej stronie dla bieżącego stanu, z obsługą dynamicznego renderowania CSR i progresywnej hydratacji SSG.

## Kluczowe punkty integracji

Wystarczy przekazać listę `[label, href, active, level]`, aby zachować domyślne zachowanie linków. W przypadku nawigacji wewnętrznej należy przekazać `onPick(href, index, label)`; zaznaczony element zostanie zaktualizowany jako pierwszy. Istniejące statyczne menu można bezpośrednio powiązać za pomocą `menuHydrate`. Podczas odinstalowywania należy wywołać odpowiednią funkcję czyszczącą.

## Przykład użycia

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentacja', [
  ['Szybki start', '#start', true],
  ['Struktura katalogów', '#tree', false, 3]
])

// Stopniowe hydratowanie statycznie wyrenderowanego DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametry i eksporty

- `Menu(dom, onPick = null, cls = '')` montuje pasek boczny i zwraca `{ root, init, setActive, unmount }`. `cls` jest dołączane do nazwy klasy węzła głównego.
- `init(title, item_li)` synchronicznie aktualizuje tytuł oraz listę linków. Każdy element ma postać `[label, href, active?, level?]`; gdy `level` jest większe niż 2, stosowane są klasy wcięcia takie jak `.L3`, a w razie pominięcia element jest traktowany jako element pierwszego poziomu. Pusty ciąg znaków w polu tytułu powoduje ukrycie paska tytułu.
- `setActive(indexOrHref)` aktualizuje bieżący element na podstawie indeksu (liczonego od zera) lub adresu linku i przewija go do widocznej pozycji.
- Po przekazaniu `onPick(href, index, label)`, przed kliknięciem linku bieżący element zostanie zaktualizowany, domyślne przekierowanie zostanie zablokowane, a wywołana zostanie funkcja zwrotna; po jej zakończeniu to aplikacja decyduje o dalszej nawigacji.
- Eksport nazwany `menuHydrate(root, onPick = null)`: bezpośrednio przejmuje wstępnie wyrenderowany węzeł `.Menu` i zwraca `[setActive, unmount]`. Jeśli węzeł nie zawiera `.MenuList`, zwracane są puste funkcje operacyjne.
