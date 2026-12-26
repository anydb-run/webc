# Komponent przycisku kopiowania ikony jednym kliknięciem (z podpowiedzią dymkową i automatycznym resetowaniem)

Po najechaniu wyświetlany jest napis 「Kopiuj」. Po zapisaniu do schowka wyświetlane jest 「Skopiowano」, a gdy przeglądarka odrzuci zapis, pojawia się 「Kopiowanie nie powiodło się」. Komunikat automatycznie wraca do stanu początkowego po dwóch sekundach.

## Kluczowe punkty integracji

Przekaż funkcję pobierającą tekst do `Copy(dom, textGet)`. Na przykład, aby skopiować zawartość pola tekstowego, użyj `Copy(dom, () => input.value)` — bieżąca wartość jest odczytywana dopiero po kliknięciu. Przy zmianie tekstu nie ma potrzeby ponownego montowania. Po opuszczeniu strony wywołaj zwróconą funkcję odinstalowującą.

## Użyj poniższego przykładu, aby zapoznać się z podstawową składnią.

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Opis parametrów

- `dom`: węzeł docelowy do zamontowania
- `textGet()`：Funkcja odczytująca tekst do skopiowania przy każdym kliknięciu, która musi zwracać ciąg znaków
- Wartość zwracana: funkcja czyszcząca `unmount()`, która niszczy zdarzenia, timer oraz subskrypcję językową
