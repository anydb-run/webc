# Tabnavigatie met een aanpasbaar uiterlijk

[Tab](https://webc.site/zh/ui/Tab) en [TabLine](https://webc.site/zh/ui/TabLine) delen dezelfde geselecteerde status en toetsenbordbediening. Wanneer u alleen tabnavigatie nodig heeft, kunt u deze rechtstreeks gebruiken.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dag'], ['week', 'Week']],
  'day',
  (value, keyboard) => show(value)
)
```

- Elk item bestaat achtereenvolgens uit de waarde, het label en een optionele `render(button, label)`. De render-callback kan een opruimfunctie retourneren.
- Met de pijltjestoetsen links en rechts wordt cyclisch geschakeld; `Home` en `End` selecteren respectievelijk het eerste en het laatste item. De tabknoppen gebruiken `.TabBtn` en krijgen bij selectie de class `.A` toegevoegd.
- `setVal(value, false)` roept bij het wisselen de vierde parameter `onChange(value, keyboard)` niet aan. De vijfde parameter `onSelect(value, index, previous)` wordt gebruikt om de externe weergave synchroon te houden en wordt ook uitgevoerd bij initialisatie en stille wisselingen. Bij de eerste aanroep is de index van het vorige item -1.
- Gebruik `setLabels(labels)` om de labels ter plekke bij te werken; roep bij het verwijderen `unmount()` aan.

## Parameters en exports

- `TabBase(dom, item_li, active_val, onChange, onSelect)` retourneert `{ nav, setVal, setLabels, unmount }`. Elk item in `item_li` is `[value, label = '', render?]`, waarbij `render(button, label)` een opruimfunctie kan retourneren. Als `active_val` niet aanwezig is, wordt het eerste item geselecteerd.
- `onChange(value, keyboard)` wordt geactiveerd wanneer de gebruiker wisselt; `keyboard` geeft aan of de wisseling via het toetsenbord plaatsvond. `onSelect(value, index, previous)` wordt geactiveerd na initialisatie, door de gebruiker veroorzaakte wisselingen en stille wisselingen; bij initialisatie is de index van het vorige item -1.
- `setVal(value, notify = true, keyboard = false)` werkt de geselecteerde waarde bij. Als `notify` onwaar is, wordt `onChange` niet aangeroepen. `setLabels(label_li)` werkt de labelteksten bij op basis van de index; items die niet worden opgegeven, blijven ongewijzigd.
