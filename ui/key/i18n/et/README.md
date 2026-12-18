# Klaviatuuri sisestusoleku tuvastamine ja ligipääsetavuse käivitamine

Tagab redigeeritavate sisestuselementide tuvastamise ning Enter / Space klaviatuuriklahvide aktiveerimise sidumise kohandatud nuppude ja globaalsete otseteede jaoks.

## Kasutusnäide

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksporditavad liidesed

- `isEditable(el)`：tuvastab, kas sõlm on `INPUT`, `TEXTAREA`, `SELECT` või redigeeritav ala
- `onKeyTap(el, fn)`：sidub mittesünnipärase nupusõlmega `Enter` ja `Space` klahvide käivitamise ning tagastab sidumise tühistamise funktsiooni
