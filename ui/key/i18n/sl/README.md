# Preverjanje stanja tipkovničnih vnosov in sprožanje dostopnosti

Omogoča ugotavljanje ureljivih vnosnih elementov in povezovanje tipkovnične aktivacije s tipkama Enter / Space za uporabo z lastnimi gumbi in globalnimi bližnjicami.

## Ključne točke vgradnje

Ob vgradnji tipkovnične aktivacije za lasten nadzornik uporabite `onKeyTap(el, fn)` za vezavo tipk Enter in preslednice; ob odstranitvi izvedite vrnjeno funkcijo za odvezavo. Izvorni gumbi že imajo tipkovnično aktivacijo. Pri bližnjicah na strani najprej z `isEditable(event.target)` izključite polja za vnos besedila.

## Primer uporabe

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Izvoženi vmesniki

- `isEditable(el)`：ugotovi, ali je vozlišče tipa `INPUT`, `TEXTAREA`, `SELECT` ali ureljivo območje
- `onKeyTap(el, fn)`: za vozlišča, ki niso nativni gumbi, poveže sprožitev s tipkama `Enter` in `Space` ter vrne funkcijo za preklic povezave

## Seznami, mreže in zavihki

- `verticalStep(event)` vrne `-1` ob pritisku na tipko gor in `1` ob pritisku na tipko dol.
- `horizontalStep(event, root?)` obravnava tipki levo in desno glede na smer branja. Privzeto uporablja smer dokumenta; ko je podan vsebnik, se usmeritev določi glede na dejansko smer razporeditve vsebnika.
- Obe funkciji preprečita le privzeto delovanje ustreznih tipk smeri. Za ostale tipke, tipke med sestavljanjem znakov prek vnosne metode in že obdelane dogodke vrneta `0`.
- `cycleIndex(index, delta, size)` s korakom `1` ali `-1` kroži med obema konca seznama. Če ni izbranega elementa, se začne pri prvem oziroma zadnjem elementu; prazen seznam vrne `-1`.
