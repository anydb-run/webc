# Okrągły przycisk powrotu z efektem matowego szkła

Okrągły przycisk powrotu z efektem matowego szkła, zgodny ze specyfikacją globalnych przycisków narzędzi; obsługuje przekierowania do linków oraz niestandardowe funkcje zwrotne po kliknięciu.

## Przykład użycia

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametry i wartość zwracana

- `dom`: węzeł nadrzędny, do którego montowany jest element
- `href`: adres linku przekierowującego, domyślnie `'/'`; przy przekazaniu pustego ciągu znaków renderowany jako przycisk do kliknięcia
- `onTap(e)`: opcjonalna funkcja zwrotna po kliknięciu
- Wartość zwracana: funkcja czyszcząca `unmount()`, usuwa węzeł i zwalnia subskrypcje zdarzeń oraz językowe
