# Nakładane, lekkie paski komunikatów (obsługują tryb normalny i błędu)

W prawym górnym rogu ekranu wyświetlaj stosowane paski powiadomień, które można zamknąć ręcznie lub które znikają automatycznie.

## Przykład użycia

```js
toast('Zapisano zmiany', 3)
toastErr('Błąd żądania sieciowego')
```

## Parametry i eksporty

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: wyświetla pasek komunikatu i zwraca funkcję `close()` do jego zamknięcia; gdy `timeout_s = 0`, pasek nie zniknie automatycznie
- `toastErr(msg_or_render, timeout_s = 5, dom)`: wyświetla pasek komunikatu w czerwonym stylu błędu
- Domyślny eksport jest taki sam jak `toast`
