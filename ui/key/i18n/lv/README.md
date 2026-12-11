# Tastatūras ievades stāvokļa noteikšana un pieejamības aktivizēšana

Nodrošina rediģējamo ievades elementu noteikšanu un Enter / Space taustiņu aktivizēšanas piesaisti, ko izmanto pielāgotām pogām un globālajām īsinājumtaustiņu kombinācijām.

## Lietošanas piemērs

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksportējamā saskarne

- `isEditable(el)`：nosaka, vai mezgls ir `INPUT`, `TEXTAREA`, `SELECT` vai rediģējams lauks
- `onKeyTap(el, fn)`：piesaista `Enter` un `Space` taustiņu aktivizēšanu nenativiem pogu mezgliem un atgriež atsaistīšanas funkciju
