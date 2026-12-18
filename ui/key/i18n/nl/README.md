# Bepaling van toetsenbordinvoerstatus en toegankelijkheidstriggering

Biedt een methode om bewerkbare invoerelementen te detecteren en koppelt Enter / Space-toetsen voor activering, ter beschikking voor aangepaste knoppen en globale sneltoetsen.

## Gebruiksvoorbeeld

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Geëxporteerde interfaces

- `isEditable(el)`: bepaalt of een node een `INPUT`, `TEXTAREA`, `SELECT` of een bewerkbaar gebied is
- `onKeyTap(el, fn)`: koppelt de `Enter`- en `Space`-toetsactivering aan een niet-native knopnode en geeft de ontbindingsfunctie terug
