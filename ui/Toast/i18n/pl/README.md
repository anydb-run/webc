# Nakładane, lekkie paski komunikatów (obsługują tryb normalny i błędu)

W prawym górnym rogu ekranu wyświetlaj stosowane paski powiadomień, które można zamknąć ręcznie lub które znikają automatycznie.

## Kluczowe punkty integracji

Jeden fragment tekstu wyświetl za pomocą `toast(msg)` lub `toastErr(msg)`. Gdy potrzebujesz osadzonej akcji, użyj `toastRender(render)`; `render(body, close)` może zwrócić funkcję czyszczącą. Dla powiadomień ciągłych ustaw limit czasu na 0, zapisz zwróconą funkcję zamykającą i wywołaj ją po zakończeniu zadania.

## Przykład użycia

```js
toast('Zapisano zmiany', 3)
toastRender((body, close) => {
  body.textContent = 'Własna treść'
  close()
})
toastErr('Błąd żądania sieciowego')
```

## Parametry i eksporty

- `toast(msg, timeout_s = 5, dom = null)`：Wyświetla pasek z komunikatem w czystym tekście i zwraca funkcję `close()` do jego zamknięcia; gdy `timeout_s = 0`, komunikat nie zamyka się automatycznie
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` umożliwia niestandardowe renderowanie treści i zwraca funkcję czyszczącą
- `toastErr(msg, timeout_s = 5, dom = null)`：Wykorzystuje wspólną implementację bazową do wyświetlania paska z komunikatem błędu w czerwonym stylu
- Domyślny eksport jest taki sam jak `toast`
