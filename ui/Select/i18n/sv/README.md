# Nedrullningsväljare i flytande glas

En ren, anpassad nedrullningsväljare med svävande frostat glas, stöder dynamisk uppdatering av alternativtext vid körning, växling med piltangenterna samt stängning via klick utanför.

## Användningsexempel

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametrar och returvärden

- `dom`：Värdnoden där komponenten fästs
- `opt_li`：Listan över alternativ, stöder strängarray eller `[value, label]`-tvådimensionell array
- `val`：Förvalt markerat värde
- `onChange(val)`：Callback vid val av nytt alternativ
- Returnerar `{ setVal, getVal, setOpts, unmount }`: ställ in värde, hämta värde, uppdatera alternativ dynamiskt samt avmontering och städning
