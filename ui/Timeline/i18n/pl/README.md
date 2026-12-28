# Nawigacja osi czasu z kartami dat pogrupowanych według roku

Lista kart dat pogrupowanych według roku, przeznaczona dla listy artykułów blogowych i dziennika zmian wersji. Na pulpicie — przyklejony panel boczny, na wąskich ekranach (`<= 860px`) przechodzi w zwykłą listę o szerokości strony. Obsługuje renderowanie CSR i statyczną hydratację SSG.

## Kluczowe punkty integracji

Oś czasu korzysta z zgrupowanej listy jako źródła danych. Po przekazaniu `onPick(href, name)` to aplikacja obsługuje przekierowanie. `init(title, group_li)` synchronicznie aktualizuje tytuł, podziały według lat i łączną liczbę elementów. `setActive(indexOrHref)` aktualizuje wyłącznie bieżący element. W przypadku strony statycznej wystarczy wywołać `timelineHydrate(root)`, aby przejąć filtrowanie według tagów.

## Przykład użycia

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Wydanie silnika', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Progresywna hydratacja statycznego DOM (montaż rozwijanej listy filtrów tagów)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametry i eksporty

- `Timeline(dom, onPick = null, extraRender = null)` zwraca `[init, setActive, unmount]`.
- `init(title, group_li)` aktualizuje tytuł, grupy i liczbę elementów. Każda grupa to `[rok, lista artykułów]`, a każdy artykuł to `[tytuł, data, link, czy zaznaczony, data ISO]`. Domyślnie link to pusty ciąg znaków, zaznaczenie ma wartość `false`; gdy data ISO jest pominięta, stosowany jest wyświetlany tekst daty.
- `setActive(indexOrHref)` aktualizuje bieżący element według indeksu (od zera) lub adresu linku. Po przekazaniu `onPick(href, name)` kliknięcie karty blokuje natywne przekierowanie i wywołuje callback; po jego zakończeniu to aplikacja decyduje o nawigacji.
- `extraRender(act)` przy pierwszym montowaniu otrzymuje węzeł strefy operacyjnej — można dodać przyciski lub komponenty i zwrócić funkcję czyszczącą.
- Nazwany eksport `timelineHydrate(root)`: hydrata listę rozwijaną `.TagFilter` wyrenderowaną przez SSR do `ui/TagFilter`, ukrywając niedopasowane karty i puste lata według atrybutu `data-tag` karty, a następnie zwraca funkcję odmontowującą.
