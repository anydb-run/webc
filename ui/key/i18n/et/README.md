# Klaviatuuri sisestusoleku tuvastamine ja ligipääsetavuse käivitamine

Tagab redigeeritavate sisestuselementide tuvastamise ning Enter / Space klaviatuuriklahvide aktiveerimise sidumise kohandatud nuppude ja globaalsete otseteede jaoks.

## Liidestamise põhipunktid

Kohandatud juhtelemendi klaviatuuril aktiveerimise liidestamisel siduge `onKeyTap(el, fn)` abil Enteri ja tühikuklahviga ning vabastamisel käitake tagastatud sidumist tühistav funktsioon. Põhilistel nuppudel on klaviatuuril aktiveerimise käitumine juba olemas. Lehe otsetee puhul saab esmalt kasutada `isEditable(event.target)` tekstisisestuse välistamiseks.

## Kasutusnäide

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksporditavad liidesed

- `isEditable(el)`：tuvastab, kas sõlm on `INPUT`, `TEXTAREA`, `SELECT` või redigeeritav ala
- `onKeyTap(el, fn)`：sidub mittesünnipärase nupusõlmega `Enter` ja `Space` klahvide käivitamise ning tagastab sidumise tühistamise funktsiooni

## Nimekirjad, ruudustikud ja vahekaardid

- `verticalStep(event)` tagastab ülesklahvi korral `-1` ja allaklahvi korral `1`.
- `horizontalStep(event, root?)` töötleb vasakut ja paremat klahvi lugemissuuna järgi. Vaikimisi kasutatakse dokumendi suunda; konteineri üleandmisel hinnatakse tegelikku paigutussuunda.
- Mõlemad funktsioonid takistavad ainult vastava suunaklahvi vaikimiskäitumist. Muude klahvide, sisestusmeetodi teksti koostamise ajal esinevate klahvide ja juba töödeldud sündmuste korral tagastatakse `0`.
- `cycleIndex(index, delta, size)` liigub nimekirja otste vahel sammuga `1` või `-1`. Valiku puudumisel alustatakse esimesest või viimasest elemendist; tühja nimekirja korral tagastatakse `-1`.
