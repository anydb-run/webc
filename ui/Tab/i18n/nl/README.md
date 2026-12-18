# Component voor het wisselen van tabbladen (ondersteunt naadloze ingedeukte hoeken en persistentie)

Cross-platform tabbladcomponent dat puur navigatieschakelen, aangepaste tabbladrendering en een naadloze weergave met ingedeukte hoeken en panelen met inhoud ondersteunt.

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
- `item_li`: configuratie-array voor tabbladen `[[val, label, renderPanel?, labelRender?], ...]`, `label` is altijd een string en `labelRender(btn)` wordt gebruikt om aangepaste inhoud in de knop te plaatsen
- `active_val`：waarde van het standaard geselecteerde item
- onChange(val): callback bij wijziging van het geselecteerde item
- store_key: optionele sleutelnaam voor persistente opslag in `localStorage`
- Geeft `[setVal, setLabels, unmount]` terug: een functie voor handmatig schakelen, een functie `setLabels([label, ...])` om tabbladtekst op basis van positie bij te werken, en een opruimfunctie
