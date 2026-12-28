# Toetsbordinvoerstatusbeoordeling en toegankelikheidsaktivering

Bied beoordeling van bewerkbare invoerelemente en Enter / Space-toetsaktiveringsbinding, vir gebruik met pasgemaakte knoppies en globale kortpaaie.

## Toegangspunte

Wanneer jy sleutelbordaktivering by 'n pasgemaakte beheer inskakel, gebruik `onKeyTap(el, fn)` om die Enter- en spasiertoets te koppel; voer die teruggegee ontbindingsfunksie uit wanneer jy dit ontkoppel. Inheemse knappe het reeds sleutelbordaktiveringsgedrag. Vir bladsykortpaaie kan jy eers `isEditable(event.target)` gebruik om teksinvoer uit te sluit.

## Gebruiksvoorbeeld

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Geëksporteerde koppelvlakke

- `isEditable(el)`: Bepaal of die nodus `INPUT`, `TEXTAREA`, `SELECT` of 'n bewerkbare gebied is
- `onKeyTap(el, fn)`: Bind `Enter`- en `Space`-toetsaktivering aan nie-inheemse knoppie-nodusse en gee die ontbindingsfunksie terug

## Lyste, roosters en oortjies

- `verticalStep(event)` gee `-1` terug wanneer die opwaartse pyletoets gedruk word, en `1` wanneer die afwaartse pyletoets gedruk word.
- `horizontalStep(event, root?)` hanteer die links- en regspyletoetse volgens die leesrigting. Standaard gebruik dit die dokumentrigting; wanneer 'n houer oorgedra word, word dit volgens die houer se werklike uitlegrigting bepaal.
- Die twee funksies keer slegs die standaardgedrag van die ooreenstemmende pyletoetse. Ander toetse, toetse tydens invoermetode se karaktervorming en reeds verwerkte gebeurtenisse gee almal `0` terug.
- `cycleIndex(index, delta, size)` beweeg met 'n stapgrootte van `1` of `-1` in 'n lus tussen die twee eindes van die lys. Wanneer niks gekies is nie, begin dit by die eerste of laaste item; 'n leë lys gee `-1` terug.
