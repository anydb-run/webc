# Komponent för flikväxling (stöd för sömlösa inåtbuktade hörn och persistens)

Plattformsoberoende flikfältkomponent som stöder ren navigeringsväxling, anpassad flikrendering samt en sömlös vy med konkava hörn och innehållspaneler.

## Användningsexempel

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametrar och returvärden

- `dom`: Värdnod för montering
- `item_li`: Array av flikkonfigurationer `[[val, label, renderPanel?, labelRender?], ...]`, där `label` alltid är en sträng och `labelRender(btn)` används för att montera anpassat innehåll i knappen.
- `active_val`: Standardvärde för vald flik
- `onChange(val)`: Callback vid valbyte av flik
- `store_key`: Valfri `localStorage`-persistensnyckel
- Returnerar `[setVal, setLabels, unmount]`: funktion för aktiv växling, funktion `setLabels([label, ...])` för att uppdatera fliketiketten efter position samt en rensningsfunktion.
