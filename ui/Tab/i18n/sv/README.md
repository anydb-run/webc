# Komponent för flikväxling (stöd för sömlösa inåtbuktade hörn och persistens)

Plattformsoberoende flikfältkomponent som stöder ren navigeringsväxling, anpassad flikrendering samt en sömlös vy med konkava hörn och innehållspaneler.

Använd [TabLine](https://webc.site/zh/ui/TabLine) när du bara behöver ett kort, understruken flikfält. Båda delar urvalstillstånd och tangentbordsoperationer. Vänster- och högerpilsknappen växlar i cykel, medan `Home` och `End` flyttar till respektive första och sista.

## Nyckelpunkter för integrering

Varje post ska åtminstone tillhandahålla ett värde och en etikett. Vid behov av anpassat innehåll skickas `renderPanel(panel)` och `labelRender(button)`. `setVal(value)` utlöser som standard `onChange(value)` vid värdeändring. Använd `setVal(value, false)` för att bara synkronisera gränssnittet. Anropa `unmount()` vid avinstallering.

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
- Sjätte parametern `lazy` har som standard värdet `false`. Vid `true` körs `renderPanel` först när varje panel väljs, och inmatat innehåll bevaras vid återkomst. För asynkron inläsning kan panelkallbacken returnera städningsfunktionen från [lazyMount](../lazyMount/) direkt.
- Returnerar `[setVal, setLabels, unmount]`: funktion för aktiv växling, funktion `setLabels([label, ...])` för att uppdatera fliketiketten efter position samt en rensningsfunktion.
