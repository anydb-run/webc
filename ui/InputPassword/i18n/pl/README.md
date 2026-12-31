# Pole do wpisywania hasła z podglądem

Uruchom `webc add InputPassword`. Komponent ponownie wykorzystuje pływającą etykietę i natywne pole wprowadzania z [Input](https://webc.site/zh/ui/Input). Kliknij ikonę oka po prawej stronie, aby przełączać widoczność hasła, zachowując wprowadzoną wartość i pozycję kursora.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nowe hasło', 'Wprowadź nowe hasło')
```

- `InputPassword(dom, value?, cls?)` domyślnie ukrywa hasło, a początkowa wartość jest pusta. Parametr `cls` obsługuje style [Input](https://webc.site/zh/ui/Input), m.in. `Sm` i `Err`.
- Logowanie domyślnie używa `current-password`. Przy rejestracji lub resetowaniu hasła ustaw `input.autocomplete` na `new-password`.
- `init(label, hint?)` aktualizuje jednocześnie etykietę i podpowiedź po nabyciu fokusu; pominięcie podpowiedzi usuwa poprzednią. Można ją wywołać w obsłudze wywołania zwrotnego `$i18n`. Tekst przycisku podglądu dla czytnika ekranu jest aktualizowany przez komponent.
- Ustawienie `input.disabled = true` ukrywa przycisk podglądu. Wywołanie `unmount()` czyści hasło i usuwa węzeł oraz nasłuchiwacze zdarzeń.
