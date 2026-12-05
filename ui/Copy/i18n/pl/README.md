# Komponent przycisku kopiowania jednym kliknięciem (z komunikatem o sukcesie i automatycznym resetowaniem)

Wieloplatformowy kontroler kopiowania, działający w środowiskach Web i Lynx za pomocą tego samego zestawu prymitywów funkcyjnych.

## Użyj poniższego przykładu, aby zapoznać się z podstawową składnią.

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Opis parametrów

- `dom`: węzeł docelowy do zamontowania
- `textGet`: funkcja `() => string` odczytująca tekst do skopiowania po kliknięciu
- Wartość zwracana: funkcja czyszcząca `unmount()`, która usuwa zdarzenia i subskrypcje językowe
