# Komponent för flikväxling (stöd för sömlösa inåtbuktade hörn och persistens)

Plattformsoberoende flikkomponent som stöder ren navigeringsväxling, funktionella dynamiska flikar samt sömlösa flikvyer med inåtbuktade hörn och innehållspaneler.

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
- `item_li`: Flikkonfigurationsmatris `[[val, label, renderPanel?], ...]`, där `label` stöder sträng eller funktion
- `active_val`: Standardvärde för vald flik
- `onChange(val)`: Callback vid valbyte av flik
- `store_key`: Valfri `localStorage`-persistensnyckel
- Returnerar `[setVal, setLabels, unmount]`: funktion för aktivt växlande, funktion för att uppdatera etiketttext på plats samt rensningsfunktion
