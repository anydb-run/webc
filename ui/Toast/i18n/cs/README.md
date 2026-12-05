# Stohovatelný lehký panel s upozorněními (podporuje běžný i chybový stav)

Zobrazuje stohovatelné oznamovací lišty v pravém horním rohu obrazovky, které lze ručně zavřít nebo zmizí automaticky. Kompatibilní s Webem i Lynx.

## Příklad použití

```js
import { toast, toastErr } from './Toast/_.js'

toast('Změny uloženy', 3)
toastErr('Síťový požadavek selhal')
```

## Parametry a exporty

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Zobrazí lištu s upozorněním a vrátí funkci `close()` pro zavření; pokud je `timeout_s = 0`, lišta se nezavře automaticky.
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Zobrazí lištu s upozorněním v červeném chybovém stylu.
- Výchozí export je stejný jako `toast`.
