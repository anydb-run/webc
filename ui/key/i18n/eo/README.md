# Determino de la stato de klavara enigo kaj lanĉo por alirebleco

Provizas determinon de redakteblaj enigaj elementoj kaj ligadon de klavara aktivigo per Enter / Space, por uzo de propraj butonoj kaj ĝeneralaj klavombinaĵoj.

## Ekzemplo de uzo

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksportitaj interfacoj

- `isEditable(el)`: determinas, ĉu nodo estas `INPUT`, `TEXTAREA`, `SELECT` aŭ redaktebla regiono
- `onKeyTap(el, fn)`: ligas lanĉon per la klavoj `Enter` kaj `Space` al neteraj butonaj nodoj kaj returnas malligilan funkcion
