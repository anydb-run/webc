# Fanenavigation med tilpasseligt udseende

[Tab](https://webc.site/zh/ui/Tab) og [TabLine](https://webc.site/zh/ui/TabLine) deler denne valgt-tilstand og tastaturstyring. Det kan bruges direkte, når der kun skal navigeres mellem faner.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dag'], ['week', 'Uge']],
  'day',
  (value, keyboard) => show(value)
)
```

- Hver post består i rækkefølge af værdi, label og valgfri `render(button, label)`. Render-callbacken kan returnere en oprydningsfunktion.
- Piltasterne til venstre og højre skifter cyklisk, og `Home` og `End` vælger henholdsvis første og sidste. Faneknapperne bruger `.TabBtn` og får `.A` tilføjet, når de er valgt.
- `setVal(value, false)` udløser ikke den fjerde parameter `onChange(value, keyboard)` ved skift. Den femte parameter `onSelect(value, index, previous)` bruges til at synkronisere med en ekstern visning og køres også ved initialisering og stille skift. Ved det første kald er den foregåendes indeks -1.
- Opdater labels in-place med `setLabels(labels)` og kald `unmount()` ved afinstallation.

## Parametre og eksport

- `TabBase(dom, item_li, active_val, onChange, onSelect)` returnerer `{ nav, setVal, setLabels, unmount }`. Hver post i `item_li` er `[value, label = '', render?]`, og `render(button, label)` kan returnere en oprydningsfunktion. Hvis `active_val` ikke findes, vælges den første post.
- `onChange(value, keyboard)` udløses ved brugerskift, hvor `keyboard` angiver, om skiftet skete via tastatur. `onSelect(value, index, previous)` udløses efter initialisering, brugerskift og stille skift; ved initialisering er den foregåendes indeks -1.
- `setVal(value, notify = true, keyboard = false)` opdaterer den valgte værdi. Hvis `notify` er falsk, kaldes `onChange` ikke. `setLabels(label_li)` opdaterer labeltekster efter indeks; poster, der ikke angives, forbliver uændrede.
