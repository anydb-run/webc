# Stohovatelný lehký panel s upozorněními (podporuje běžný i chybový stav)

V pravém horním rohu obrazovky zobrazuje nahromaděné plovoucí lišty zpráv, které lze ručně zavřít nebo které zmizí automaticky.

## Příklad použití

```js
toast('Změny uloženy', 3)
toastErr('Síťový požadavek selhal')
```

## Parametry a exporty

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Zobrazí lištu s upozorněním a vrátí funkci `close()` pro zavření; pokud je `timeout_s = 0`, lišta se nezavře automaticky.
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Zobrazí lištu s upozorněním v červeném chybovém stylu.
- Výchozí export je stejný jako `toast`.
