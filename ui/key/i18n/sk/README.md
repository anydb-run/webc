# Detekcia stavu vstupu z klávesnice a spúšťanie bezbariérovosti

Poskytuje detekciu editovateľných vstupných prvkov a väzbu aktivácie pomocou klávesov Enter / Space, určenú pre vlastné tlačidlá a globálne klávesové skratky.

## Príklad použitia

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exportované rozhrania

- `isEditable(el)`：zistí, či je daný uzel typu `INPUT`, `TEXTAREA`, `SELECT` alebo editovateľná oblasť
- `onKeyTap(el, fn)`：naviaže na neprvotné tlačidlové uzly spúšťanie pomocou klávesov `Enter` a `Space` a vráti funkciu na odvolanie väzby
