# Trwałe lokalne odczyty i zapisy par klucz–wartość

Bezpieczne opakowanie odczytów i zapisów ciągów znaków w przeglądarkowym `localStorage`, kompatybilne ze środowiskiem SSR lub środowiskiem bez uprawnień do przechowywania danych.

## Kluczowe punkty integracji

Przekaż niepusty klucz pamięci oraz ciąg znaków wartości. `storeRead(key)` zwraca pusty ciąg znaków, gdy nie ma zapisu lub pamięć jest niedostępna. W przypadku zapisu danych ustrukturyzowanych strona wywołująca powinna samodzielnie wybrać metodę kodowania. Różne komponenty powinny używać oddzielnych kluczy, aby uniknąć nadpisywania preferencji innych komponentów.

## Przykład użycia

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksportowane interfejsy

- `storeRead(key)`: odczytuje wartość ciągu znaków dla danego klucza; w środowisku bez możliwości przechowywania danych lub gdy wartość jest pusta, zwraca pusty ciąg znaków
- `storeWrite(key, val)`: zapisuje wartość ciągu znaków dla danego klucza; jeśli `key` jest pusty lub środowisko nie obsługuje przechowywania, operacja jest cicho pomijana
