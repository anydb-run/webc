# Component voor het wisselen van tabbladen (ondersteunt naadloze ingedeukte hoeken en persistentie)

Cross-platform tabbladcomponent dat puur navigatieschakelen, aangepaste tabbladrendering en een naadloze weergave met ingedeukte hoeken en panelen met inhoud ondersteunt.

Wanneer u alleen een tabbalk met korte underscores nodig heeft, gebruikt u [TabLine](https://webc.site/zh/ui/TabLine). Beide delen dezelfde geselecteerde status en toetsenbordbediening. Met de pijltjestoetsen links en rechts schakelt u cyclisch, en met `Home` en `End` gaat u naar het begin of het einde.

## Belangrijke punten voor integratie

Elk item moet op zijn minst een waarde en een label hebben. Als u aangepaste inhoud nodig heeft, geeft u ook `renderPanel(panel)` en `labelRender(button)` mee. Wanneer de waarde verandert, roept `setVal(value)` standaard `onChange(value)` aan. Gebruik `setVal(value, false)` als u alleen de interface wilt synchroniseren. Roep `unmount()` aan bij het verwijderen.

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
- De zesde parameter `lazy` heeft standaard de waarde `false`. Als u `true` meegeeft, wordt `renderPanel` pas uitgevoerd wanneer een paneel voor het eerst wordt geselecteerd. De ingevoerde inhoud blijft behouden wanneer u erheen terugkeert. Voor asynchrone laden kan de paneel-callback direct de cleanup-functie van [lazyMount](../lazyMount/) retourneren.
- Geeft `[setVal, setLabels, unmount]` terug: een functie voor handmatig schakelen, een functie `setLabels([label, ...])` om tabbladtekst op basis van positie bij te werken, en een opruimfunctie
