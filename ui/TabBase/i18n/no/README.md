# Fanenavigasjon med justerbart utseende

[Tab](https://webc.site/zh/ui/Tab) og [TabLine](https://webc.site/zh/ui/TabLine) deler dette valgt-tilstand- og tastaturoppsettet. Bruk det direkte hvis du bare trenger fanenavigasjon.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dag'], ['week', 'Uke']],
  'day',
  (value, keyboard) => show(value)
)
```

- Hver post består i rekkefølge av verdi, merkelapp og valgfri `render(button, label)`. Render-tilbakekallingen kan returnere en oppryddingsfunksjon.
- Venstre- og høyrepiltastene bytter i en sirkel, `Home` og `End` velger henholdsvis første og siste. Faneknappene bruker `.TabBtn`, og `.A` legges til når de er valgt.
- Ved bytte med `setVal(value, false)` utløses ikke den fjerde parameteren `onChange(value, keyboard)`. Den femte parameteren `onSelect(value, index, previous)` brukes til å synkronisere eksterne visninger og kjøres også ved initialisering og stille bytter. Ved første anrop er indeksen til forrige post -1.
- Bruk `setLabels(labels)` for å oppdatere merkelappene på stedet. Kall `unmount()` ved avinstallasjon.

## Parametere og eksport

- `TabBase(dom, item_li, active_val, onChange, onSelect)` returnerer `{ nav, setVal, setLabels, unmount }`. Hver post i `item_li` er `[value, label = '', render?]`, og `render(button, label)` kan returnere en oppryddingsfunksjon. Hvis `active_val` ikke finnes, velges den første posten.
- `onChange(value, keyboard)` utløses når brukeren bytter; `keyboard` angir at byttet skjedde via tastatur. `onSelect(value, index, previous)` utløses etter initialisering, brukerstyrte bytter og stille bytter; indeksen til forrige post ved initialisering er -1.
- `setVal(value, notify = true, keyboard = false)` oppdaterer den valgte verdien; hvis `notify` er falsk, kalles ikke `onChange`. `setLabels(label_li)` oppdaterer merkelappene basert på indeks; poster som ikke oppgis beholdes som de er.
