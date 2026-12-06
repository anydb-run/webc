# Komponent wyszukiwania w globalnym panelu poleceń

Okrągły przycisk wyszukiwania o efekcie matowego szkła połączony z wyskakującym panelem filtrów, obsługujący skróty klawiszowe `/` i `Cmd+K`, nawigację strzałkami w górę i w dół oraz adaptacyjny układ dla klawiatury ekranowej na urządzeniach mobilnych.

## Przykład użycia

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Kopiowanie komponentu jednym kliknięciem', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametry i eksport

- Domyślny eksport `Search(dom, listGet, pop_dom, onPick)`: montuje przycisk wyszukiwania oraz globalne skróty klawiszowe, zwraca `unmount()`
- Eksport nazwany `searchOpen(pop_dom, listGet, onPick, onClose)`: bezpośrednio wyświetla panel wyszukiwania i zwraca funkcję zamykającą
- `listGet`: obsługuje tablicę lub synchroniczną/asynchroniczną funkcję zwracającą listę `[name, brief, href?]`
