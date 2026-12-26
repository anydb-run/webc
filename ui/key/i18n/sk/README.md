# Detekcia stavu vstupu z klávesnice a spúšťanie bezbariérovosti

Poskytuje detekciu editovateľných vstupných prvkov a väzbu aktivácie pomocou klávesov Enter / Space, určenú pre vlastné tlačidlá a globálne klávesové skratky.

## Kľúčové body integrácie

Pri pripájaní klávesnicovej aktivácie do vlastných ovládacích prvkov použite `onKeyTap(el, fn)` na viazanie klávesov Enter a medzerník; pri odinštalovaní vykonajte vrátenú funkciu na uvoľnenie viazania. Natívne tlačidlá už obsahujú správanie klávesnicovej aktivácie. Pri klávesových skratkách na stránke môžete najprv pomocou `isEditable(event.target)` vylúčiť textové vstupy.

## Príklad použitia

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exportované rozhrania

- `isEditable(el)`：zistí, či je daný uzel typu `INPUT`, `TEXTAREA`, `SELECT` alebo editovateľná oblasť
- `onKeyTap(el, fn)`：naviaže na neprvotné tlačidlové uzly spúšťanie pomocou klávesov `Enter` a `Space` a vráti funkciu na odvolanie väzby

## Zoznamy, mriežky a záložky

- `verticalStep(event)` pri stlačení klávesa so šípkou nahor vráti `-1`, pri stlačení klávesa so šípkou nadol vráti `1`.
- `horizontalStep(event, root?)` spracúva klávesy so šípkami doľava a doprava podľa smeru čítania. Predvolene používa smer dokumentu; ak sa preda kontajner, smer sa určí podľa skutočného rozloženia tohto kontajnera.
- Obe funkcie blokujú predvolené správanie iba príslušných smerných klávesov. Iné klávesy, klávesy stláčané počas skladania znakov vstupnou metódou a už spracované udalosti vracajú `0`.
- `cycleIndex(index, delta, size)` cyklicky prechádza medzi koncami zoznamu o krok veľkosti `1` alebo `-1`. Ak nie je vybraná žiadna položka, začína od prvej alebo poslednej položky; prázdny zoznam vráti `-1`.
