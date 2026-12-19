# Komponent wyszukiwania w globalnym panelu poleceń

Okrągły przycisk wyszukiwania z efektem matowego szkła w połączeniu z wyskakującym panelem filtrów, obsługuje skróty klawiszowe `/` i `Cmd+K`, automatyczną aktualizację źródła danych wyszukiwania bez odświeżania strony przy zmianie języka, wybór za pomocą strzałek w górę i w dół oraz adaptacyjny układ dostosowany do klawiatury ekranowej na urządzeniach mobilnych.

## Kluczowe punkty integracji

Wystarczy otworzyć panel, aby rozpocząć wprowadzanie. Komponent jednocześnie ładuje moduł listy wyszukiwania oraz dane; w czasie oczekiwania wyświetlany jest tekst `Load`, a w przypadku błędu można spróbować ponownie. Po wybraniu wyniku funkcja `onPick(item)` otrzymuje pełny wpis, a aplikacja decyduje, jak wykonać nawigację. Jeśli chcesz otworzyć panel tylko raz, wywołaj `searchOpen` i zapisz zwróconą przez nią funkcję zamykającą.

## Przykład użycia

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Jeśli dane pochodzą ze słownika komponentu, można je zainicjować bezpośrednio w funkcji zwrotnej słownika. Po zmianie języka należy ponownie wywołać `init`; otwarty panel odświeży wyniki nową listą, zachowując jednocześnie wprowadzone hasło wyszukiwania.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Przed zamknięciem strony najpierw wywołaj `un_i18n()`, aby anulować subskrypcje zewnętrzne, a następnie `unmount()`, aby zamknąć panel i zwolnić skróty klawiszowe.

## Parametry i eksport

- Wywołaj `Search(dom, pop_dom, onPick?)`, aby zamontować przycisk wyszukiwania i skróty klawiszowe; funkcja zwróci `[init, unmount]`. Użyj `init(sourceGet)`, aby ustawić lub zmienić funkcję ładowania.
- Eksport nazwany `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: bezpośrednio wyświetla panel wyszukiwania i zwraca funkcję zamykającą
- `sourceGet(lang, signal)` przyjmuje kod języka oraz opcjonalny sygnał anulowania i zwraca tablicę wpisów lub Promise rozwiązywaną do takiej tablicy. Każdy wpis ma postać `[name, brief, href?]` – odpowiednio nazwa, krótki opis i opcjonalny link. W przypadku braku wyników zwracany jest `[]`. Przy zmianie języka, źródła danych lub zamknięciu panelu stary sygnał jest anulowany, a spóźnione wyniki nie nadpisują nowej listy.
- `onPick(item)` otrzymuje wybrany pełny wpis i nie wymaga zwracania wartości. Komponent natychmiast zamyka panel po wywołaniu tej funkcji.
