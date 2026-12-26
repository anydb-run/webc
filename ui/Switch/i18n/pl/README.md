# Przełączanie ustawienia

Kliknięcie tekstu, przełącznika lub naciśnięcie spacji po uzyskaniu fokusowania pozwala przełączyć stan. Przełącznik wykorzystuje natywne pole wyboru i obsługuje przesyłanie formularza, resetowanie oraz obsługę klawiatury.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Istniejący awatar')
```

- `Switch(dom, checked, onChange)` domyślnie jest wyłączone. Podczas przełączania przez użytkownika wywoływana jest opcjonalna funkcja `onChange(checked)`, która otrzymuje wartość logiczną.
- `init(text)` ustawia widoczną etykietę oraz nazwę dla czytników ekranu. Funkcję można wywołać ponownie przy zmianie języka – stan przełącznika pozostaje niezmieniony.
- Stan można odczytać lub ustawić za pomocą `input.checked`. Przypisanie wartości w kodzie nie wywołuje funkcji zwrotnej. Ustawienie `input.disabled = true` tymczasowo wyłącza przełącznik.
- Wywołanie `unmount()` usuwa węzeł oraz nasłuchiwacze zdarzeń.
