# Ocena stanu wprowadzania danych z klawiatury i wyzwalanie funkcji dostępności

Udostępnia mechanizm sprawdzania, czy element jest edytowalny, oraz powiązanie z aktywacją za pomocą klawiszy Enter / Space, przeznaczony do użytku z niestandardowymi przyciskami i globalnymi skrótami klawiszowymi.

## Kluczowe punkty integracji

Podczas integrowania niestandardowych elementów sterujących z aktywacją klawiaturą użyj `onKeyTap(el, fn)`, aby powiązać klawisze Enter i spację; po odinstalowaniu wywołaj zwróconą funkcję rozłączającą. Natywne przyciski już obsługują aktywację klawiaturą. W przypadku skrótów klawiszowych na stronie można najpierw użyć `isEditable(event.target)`, aby wykluczyć pola tekstowe.

## Przykłady użycia

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksportowane interfejsy

- `isEditable(el)`：określa, czy dany węzeł to `INPUT`, `TEXTAREA`, `SELECT` czy obszar edytowalny
- `onKeyTap(el, fn)`：powiązuje z węzłem niebędącym natywnym przyciskiem wyzwalanie akcji za pomocą klawiszy `Enter` i `Space`, zwracając funkcję do rozłączenia powiązania

## Listy, siatki i karty

- `verticalStep(event)` zwraca `-1` dla klawisza w górę i `1` dla klawisza w dół.
- `horizontalStep(event, root?)` obsługuje klawisze w lewo i w prawo w zależności od kierunku czytania. Domyślnie wykorzystuje kierunek dokumentu; po przekazaniu kontenera kierunek jest określany na podstawie rzeczywistego układu tego kontenera.
- Obie funkcje blokują wyłącznie domyślne zachowanie odpowiednich klawiszy kierunkowych. Dla innych klawiszy, klawiszy naciskanych podczas składania znaków w IME oraz już przetworzonych zdarzeń zwracają `0`.
- `cycleIndex(index, delta, size)` przesuwa o krok `1` lub `-1` w pętli między końcami listy. W przypadku braku zaznaczenia rozpoczyna od pierwszego lub ostatniego elementu; dla pustej listy zwraca `-1`.
