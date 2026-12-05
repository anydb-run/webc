# A halmozható, könnyű értesítősáv (normál és hibás állapotot egyaránt támogat)

A képernyő jobb felső sarkában egymásra halmozottan jelenít meg értesítősávokat, amelyek kézzel bezárhatók vagy automatikusan eltűnnek; kompatibilis a Webbel és a Lynxszel.

## A használat példája

```js
import { toast, toastErr } from './Toast/_.js'

toast('A módosítások mentése megtörtént', 3)
toastErr('A hálózati kérés sikertelen')
```

## Paraméterek és exportálás

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：Megjeleníti az értesítősávot, és a `close()` függvényt adja vissza; `timeout_s = 0` esetén nem záródik be automatikusan.
- Piros hibaüzenet-sáv megjelenítése
- A default export megegyezik a `toast` értékével
