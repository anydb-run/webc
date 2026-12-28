# Navigering med flikar vars utseende kan anpassas

[Tab](https://webc.site/zh/ui/Tab) och [TabLine](https://webc.site/zh/ui/TabLine) delar samma valda tillstånd och tangentbordskontroller. Används de direkt när bara fliknavigering behövs.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dag'], ['week', 'Vecka']],
  'day',
  (value, keyboard) => show(value)
)
```

- Varje element består i tur och ordning av ett värde, en etikett och en valfri `render(button, label)`. Renderingsanropet kan returnera en städningsfunktion.
- Piltangenterna vänster och höger växlar cirkulärt, medan `Home` och `End` väljer det första respektive sista elementet. Flikknapparna använder klassen `.TabBtn` och får klassen `.A` när de är valda.
- `setVal(value, false)` utlöser inte den fjärde parametern `onChange(value, keyboard)` vid växling. Den femte parametern `onSelect(value, index, previous)` används för att synkronisera en extern vy och anropas även vid initialisering och tysta växlingar. Vid första anropet är indexet för föregående element -1.
- Använd `setLabels(labels)` för att uppdatera etiketterna på plats och anropa `unmount()` vid avmontering.

## Parametrar och export

- `TabBase(dom, item_li, active_val, onChange, onSelect)` returnerar `{ nav, setVal, setLabels, unmount }`. Varje element i `item_li` är `[value, label = '', render?]`, där `render(button, label)` kan returnera en städningsfunktion. Om `active_val` saknas väljs det första elementet.
- `onChange(value, keyboard)` utlöses när användaren växlar, där `keyboard` indikerar att växlingen skedde med tangentbordet. `onSelect(value, index, previous)` utlöses vid initialisering, användarväxling och efter tysta växlingar; vid initialisering är indexet för föregående element -1.
- `setVal(value, notify = true, keyboard = false)` uppdaterar det valda värdet. Om `notify` är falskt anropas inte `onChange`. `setLabels(label_li)` uppdaterar etiketterna enligt index; element som inte anges behåller sin ursprungliga text.
