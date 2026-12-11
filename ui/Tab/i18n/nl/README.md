# Component voor het wisselen van tabbladen (ondersteunt naadloze ingedeukte hoeken en persistentie)

Cross-platform component voor de tabbalk, ondersteunt zuiver navigatiewisselen, dynamische tabbladen op functiebasis en een tabweergave met naadloze ingedeukte hoeken en inhoudspanelen.

## Gebruiksvoorbeeld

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

## Parameters en retourwaarden

- `dom`: het hostnode waaraan wordt gekoppeld
- `item_li`：configuratiearray voor labels `[[val, label, renderPanel?], ...]`, waarbij `label` een string of functie kan zijn
- `active_val`：waarde van het standaard geselecteerde item
- onChange(val): callback bij wijziging van het geselecteerde item
- store_key: optionele sleutelnaam voor persistente opslag in `localStorage`
- Geeft `[setVal, setLabels, unmount]` terug: de functie voor handmatige schakeling, de functie voor directe bijwerking van labeltekst en de opruimfunctie
