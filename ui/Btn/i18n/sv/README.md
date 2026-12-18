# System för enhetliga knappar i flytande glas

Baserad på `Lg`-designtokens för att tillhandahålla enhetliga standardknappar, primära åtgärdsknappar, varningsknappar, runda verktygsknappar och inline-ikonknappar.

## Användningsexempel

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Beskrivning av stilklasser

- `.Btn`: Standardknapp i glasformad kapsel, stöder modifierarna `.Main` (primärblå), `.Err` (varningsröd) och `.Pill` (rundad kapsel med flytande glas)
- `.BtnC`: Rund, flytande verktygsknapp på `44x44px`, stöder `.Sm` (kompakt rund knapp på `28x28px`) och har en inbyggd platshållare för `.Ico`-ikoner
- `.BtnP`: Delar samma glas-kapselbas för textpillknappar med `.BtnC` (`44px` hög, adaptiv bredd), `.A` anger det aktuella objektet (insett skugga)
- `.BtnIco`: Inline-ikonknapp på `32x32px` (automatiskt skydd mot kompression)
