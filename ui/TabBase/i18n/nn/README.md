# Navigasjon med fanar som kan tilpassast utseendemessig

[Tab](https://webc.site/zh/ui/Tab) og [TabLine](https://webc.site/zh/ui/TabLine) deler dette settet av vald tilstand og tangentbordskontrollar. Når du berre treng fanenavigasjon, kan dei brukast direkte.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dag'], ['week', 'Veke']],
  'day',
  (value, keyboard) => show(value)
)
```

- Kvar post består i rekkjefølgje av verdi, merkelapp og valfri `render(button, label)`. Renderingsreturkallet kan returnere ein oppryddingsfunksjon.
- Piltangentane til høgre og venstre byter mellom postane i ein ring, medan `Home` og `End` vel den første eller siste posten. Faneknappane bruker klassen `.TabBtn`, og ved vald tilstand blir `.A` lagt til.
- Når `setVal(value, false)` blir brukt til å byte, blir den fjerde parameteren `onChange(value, keyboard)` ikkje utløyst. Den femte parameteren `onSelect(value, index, previous)` blir brukt til å synkronisere eit eksternt visningslag og blir òg køyrd ved initialisering og stille byte. Ved første innkalling er indeksen til den førre posten -1.
- Bruk `setLabels(labels)` til å oppdatere merkelappane på staden, og kall `unmount()` når komponenten blir fjerna.

## Parametrar og eksportar

- `TabBase(dom, item_li, active_val, onChange, onSelect)` returnerer `{ nav, setVal, setLabels, unmount }`. Kvar post i `item_li` er `[value, label = '', render?]`, og `render(button, label)` kan returnere ein oppryddingsfunksjon. Dersom `active_val` ikkje er oppgjeven, blir den første posten vald.
- `onChange(value, keyboard)` blir utløyst når brukaren byter, der `keyboard` indikerer at bytet skjedde via tangentbordet. `onSelect(value, index, previous)` blir utløyst ved initialisering, brukarbyte og stille byte, og indeksen til den førre posten ved initialisering er -1.
- `setVal(value, notify = true, keyboard = false)` oppdaterer den valde verdien. Dersom `notify` er falsk, blir `onChange` ikkje kalla. `setLabels(label_li)` oppdaterer merkelappane etter indeks; postar som ikkje blir oppgjevne, blir stående uendra.
