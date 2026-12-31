# Płynne karty i listy z matowego szkła

Półprzezroczyste, szklane karty z linkami/operacjami oraz adaptacyjne listy siatkowe; po najechaniu myszą po prawej stronie pojawia się cienka strzałka, a aktywne elementy są podświetlane.

## Kluczowe punkty integracji

Wywołanie `Card(dom)` montuje komponent, a użycie `init(item_li, index?)` do wyświetlania zwykłego linku oznacza, że to przeglądarka obsługuje przekierowanie. Po przekazaniu `onPick(item, index)` kliknięcie najpierw zmienia zaznaczony element, a następnie przekazuje oryginalny wpis i indeks do funkcji zwrotnej, w której aplikacja obsługuje nawigację. `setActive(-1)` usuwa podświetlenie, a przed opuszczeniem strony wywołuje się `unmount()`.

## Przykład użycia

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Komponent do kopiowania jednym kliknięciem', '/Copy']], 0)
```

## Parametry i eksporty

- `Card(dom, onPick?)` zwraca `[init, setActive, unmount]`. Każdy element ma postać `[name, brief, href?]`. Gdy w `init` pominięto indeks, zachowywana jest nadal aktualna pozycja zaznaczenia.
- Eksport nazwany `cardOne(dom, name, brief, href, onTap)`: montuje pojedynczą kartę i zwraca `unmount()`
- .Card > .Name stosuje poziomy układ elastyczny z dozwolonym zawijaniem wierszy, co pozwala na równoległe wyświetlanie etykiet statusu obok nagłówka
- .Card.Draft: wariant szkicowy, z przerywaną, cienką, bursztynową ramką i jasnym, ciepłym szklistym tłem, służący do odróżniania nieopublikowanych pozycji w trybie developerskim
