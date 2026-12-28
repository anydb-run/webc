# Tastatūras ievades stāvokļa noteikšana un pieejamības aktivizēšana

Nodrošina rediģējamo ievades elementu noteikšanu un Enter / Space taustiņu aktivizēšanas piesaisti, ko izmanto pielāgotām pogām un globālajām īsinājumtaustiņu kombinācijām.

## Pievienošanas pamatprincipi

Pievienojot tastatūras aktivizēšanu pielāgotai vadīklai, izmantojiet `onKeyTap(el, fn)`, lai piesaistītu Enter un atstarpes taustiņus; atinstalēšanas laikā izpildiet atgriezto atsaistīšanas funkciju. Dzimtajām pogām tastatūras aktivizēšana jau ir iestrādāta. Lapas īsātaustiņus var vispirms izmantot ar `isEditable(event.target)`, lai izslēgtu teksta ievadi.

## Lietošanas piemērs

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksportējamā saskarne

- `isEditable(el)`：nosaka, vai mezgls ir `INPUT`, `TEXTAREA`, `SELECT` vai rediģējams lauks
- `onKeyTap(el, fn)`：piesaista `Enter` un `Space` taustiņu aktivizēšanu nenativiem pogu mezgliem un atgriež atsaistīšanas funkciju

## Saraksti, režģi un cilnes

- `verticalStep(event)` nospiežot augšupvērsto taustiņu atgriež `-1`, nospiežot lejupvērsto taustiņu — `1`.
- `horizontalStep(event, root?)` apstrādā kreisās un labās puses taustiņus atbilstoši lasīšanas virzienam. Pēc noklusējuma tiek izmantots dokumenta virziens; norādot konteineru, virziens tiek noteikts pēc konteinera faktiskā izkārtojuma.
- Abas funkcijas bloķē tikai attiecīgo virziena taustiņu noklusējuma darbību. Pārējie taustiņi, taustiņi, kas tiek nospiesti ievadmetodes simbolu ievadīšanas laikā, un jau apstrādātie notikumi visos gadījumos atgriež `0`.
- `cycleIndex(index, delta, size)` cikliski pārvietojas starp saraksta galu ar soli `1` vai `-1`. Ja nav atlasīts nekas, sāk no pirmā vai pēdējā elementa; tukšam sarakstam atgriež `-1`.
