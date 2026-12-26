# Nedrullningsväljare i flytande glas

En ren, anpassad nedrullningsväljare med svävande frostat glas, stöder dynamisk uppdatering av alternativtext vid körning, växling med piltangenterna samt stängning via klick utanför.

## Viktiga punkter för anslutning

Använd `[value, label, meta?]` för att representera ett element. När användaren gör ett val utlöses `onChange(value)`. När programmet anropar `setVal(value)` utförs en tyst uppdatering som standard; för synkron notis, använd `setVal(value, true)`. `init(opt_li, val?)` uppdaterar alternativen och det valda värdet synkront. Om värdet utelämnas bibehålls ett fortfarande giltigt val, annars väljs det första alternativet. Vid avmontering, anropa `unmount()`.

## Användningsexempel

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametrar och returvärden

- `dom`：Värdnoden där komponenten fästs
- `opt_li`: en lista med optionstuplar `[[value, label, meta?], ...]`, där `meta` är den dämpade hjälptexten till höger, t.ex. sidantal, med monospace-siffror
- `val`：Förvalt markerat värde
- Optionsnoderna har `data-val` (värde), `.OptTxt` (text) och valfria `.OptMeta` (hjälptext), vilket underlättar återfyllning via DOM efter kloning
- `onChange(val)`：Callback vid val av nytt alternativ
- `Select(dom, onChange?)` returnerar `{ init, setVal, getVal, unmount }`. `getVal()` läser det aktuella värdet, och `init` utlöser inte `onChange`.
