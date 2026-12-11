# Toetsbordinvoerstatusbeoordeling en toegankelikheidsaktivering

Bied beoordeling van bewerkbare invoerelemente en Enter / Space-toetsaktiveringsbinding, vir gebruik met pasgemaakte knoppies en globale kortpaaie.

## Gebruiksvoorbeeld

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Geëksporteerde koppelvlakke

- `isEditable(el)`: Bepaal of die nodus `INPUT`, `TEXTAREA`, `SELECT` of 'n bewerkbare gebied is
- `onKeyTap(el, fn)`: Bind `Enter`- en `Space`-toetsaktivering aan nie-inheemse knoppie-nodusse en gee die ontbindingsfunksie terug
