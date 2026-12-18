# Asynchroniczne montowanie modułów i ładowarka z ponawianiem prób

Narzędzie do asynchronicznego montowania piaskownicy w czystym JS; podczas montowania automatycznie wyświetla animację ładowania [Load](../Load/) w czystym CSS, obsługuje anulowanie wyścigów przy dynamicznym `import()`, przechwytywanie błędów oraz renderuje przycisk ponownego próbowania. Po odmontowaniu automatycznie zwalnia zasoby związane z cyklem życia modułów podrzędnych.

## Przykład użycia

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Ładowanie nie powiodło się, kliknij, aby spróbować ponownie'
)
```

## Parametry i wartość zwracana

- `host`：węzeł kontenera do montowania
- `loader`：funkcja ładowania modułu zwracająca `Promise` w postaci `() => import(...)`, która musi domyślnie eksportować `(dom) => unmount`
- `onReady`：opcjonalna funkcja wywoływana po zakończeniu（po pomyślnym zamontowaniu lub wyrenderowaniu przycisku ponowienia prób）
- `errTextGet`：opcjonalna funkcja pobierania tekstu błędu w postaci `() => string`
- Zwraca funkcję czyszczącą `unmount()`, która anuluje nieukończone ładowanie i odinstalowuje już zamontowane podwidoki
