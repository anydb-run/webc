# System för enhetliga knappar i flytande glas

Baserad på `Lg`-designtokens för att tillhandahålla enhetliga standardknappar, primära åtgärdsknappar, varningsknappar, runda verktygsknappar och inline-ikonknappar.

## Viktiga punkter för integration

Importera `./ui/Btn/_.js` i komponentens ingångspunkt. Knappens händelser binds av anroparen. När en begäran skickas, sätt `button.disabled = true` och återställ den därefter baserat på affärsstatusen. Om nedräkningen för verifieringskoden fortfarande pågår ska knappen förbliva inaktiverad. Ikonknappar behöver en läsbar etikett.

## Användningsexempel

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Beskrivning av stilklasser

- `.Btn`: Standardknapp i glasformad kapsel, stöder modifierarna `.Main` (primärblå), `.Err` (varningsröd) och `.Pill` (rundad kapsel med flytande glas)
- `.Btn.Add` visar ett plustecken före texten, vars färg ändras i takt med textfärgen, och det förblir synligt vid hovring och nedtryckning. Kan kombineras med `.Main` och `.LgBtn`.
- `.Btn.Multiline`: Lång text radbryts automatiskt och knappen blir högre efter innehållet, lämpligt för sidoställda åtgärder på smala skärmar.
- `.BtnC`: Rund, flytande verktygsknapp på `44x44px`, stöder `.Sm` (kompakt rund knapp på `28x28px`) och har en inbyggd platshållare för `.Ico`-ikoner
- `.BtnP`: Delar samma glas-kapselbas för textpillknappar med `.BtnC` (`44px` hög, adaptiv bredd), `.A` anger det aktuella objektet (insett skugga)
- `.BtnIco`: Inline-ikonknapp på `32x32px` (automatiskt skydd mot kompression)
