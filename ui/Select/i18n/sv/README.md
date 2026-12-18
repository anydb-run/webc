# Nedrullningsväljare i flytande glas

En ren, anpassad nedrullningsväljare med svävande frostat glas, stöder dynamisk uppdatering av alternativtext vid körning, växling med piltangenterna samt stängning via klick utanför.

## Användningsexempel

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametrar och returvärden

- `dom`：Värdnoden där komponenten fästs
- `opt_li`: en lista med optionstuplar `[[value, label, meta?], ...]`, där `meta` är den dämpade hjälptexten till höger, t.ex. sidantal, med monospace-siffror
- `val`：Förvalt markerat värde
- Optionsnoderna har `data-val` (värde), `.OptTxt` (text) och valfria `.OptMeta` (hjälptext), vilket underlättar återfyllning via DOM efter kloning
- `onChange(val)`：Callback vid val av nytt alternativ
- Returnerar `{ setVal, getVal, setOpts, unmount }`: ställ in värde, hämta värde, uppdatera alternativ dynamiskt samt avmontering och städning
