# Datę, miesiąc i rok można wpisać ręcznie lub wybrać z kalendarza

Dobierz precyzję wedle potrzeb. Do daty wyjazdu użyj `InputDate`, do miesiąca rozliczeniowego `InputMonth`, a do roku ukończenia studiów `InputYear`. Miesiące i lata nie są uzupełniane o fikcyjne dni lub miesiące.

```js
const departure = InputDate(form)
departure.init('Data wyjazdu')
```

## Wprowadzanie i wybór

- Wpisz `20280229`, `2028/2/29` lub `2028-2-29`. Po naciśnięciu Enter lub opuszczeniu pola wartość zostanie jednolicie wyświetlona jako `2028-02-29`. Nieprawidłowa data jest zachowywana w oryginalnej formie wraz z komunikatem; naciśnięcie Esc przywraca ostatnią prawidłową wartość.
- Kliknij kalendarz po prawej stronie lub naciśnij ↓ w polu wprowadzania, aby go rozwinąć. Kliknięcie roku lub miesiąca na górze pozwala na bezpośredni wybór, a przyciski strzałek służą do przełączania stron. Tydzień rozpoczyna się od poniedziałku.
- W komórkach z datami poruszaj się klawiszami strzałek, przełączaj strony Page Up i Page Down, a wybieraj Enterem lub Spacją. Naciśnięcie Esc zwija kalendarz; przeglądanie nie zmienia wybranej wartości.
- Na dole można wyczyścić pole lub, korzystając z lokalnej daty urządzenia, wybrać bieżący dzień, miesiąc lub rok.

## Precyzja i zwracane wartości

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Miesiąc rozliczeniowy')
bill.setVal('2026-06')
graduation.init('Rok ukończenia studiów')
graduation.setVal('2024')
```

- Ten sam moduł domyślnie eksportuje `InputDate`, a eksportowane nazwowo są `InputMonth` i `InputYear`. Wszystkie trzy punkty wejściowe przyjmują kontener montujący oraz opcjonalną funkcję `onChange(value)`.
- Wartości mają kolejno format `YYYY-MM-DD`, `YYYY-MM` i `YYYY`, a zakres lat wynosi od 0001 do 9999. Po wyczyszczeniu wartość to `''`. Powiadomienie jest wysyłane wyłącznie, gdy zmieni się prawidłowa wartość przesłana przez użytkownika.
- `init(label)` aktualizuje pływającą etykietę. Funkcję można wywołać ponownie przy zmianie języka; zachowywana jest treść wprowadzenia, wybór i pozycja przeglądania.
- `setVal(text, notify = false)` zapisuje wartość i uporządkowuje format. W przypadku sukcesu zwraca `true`, przy nieprawidłowej wartości — `false` i zachowuje poprzednią wartość. Przekazanie `true` powoduje powiadomienie przy zmianie wartości.
- `getVal()` zwraca ostatnią przesłaną prawidłową wartość. `input` to natywne pole wprowadzania, obsługujące ustawianie atrybutów `name`, `required` i `disabled`. Nieprzesłaną treść oryginalną odczytuje się przez `input.value`.
- `unmount()` zwija kalendarz oraz usuwa węzły i nasłuchiwacze.
