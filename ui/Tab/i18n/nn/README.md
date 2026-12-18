# Komponent for fanebyting (støttar sømlause innskotne hjørne og varleg lagring)

Plattformuavhengig fanebladkomponent som støttar rein navigeringsskifting, tilpassa teikning av faneblad og sømløst fanebladsyn med innhaldspanel og avrunda hjørne.

## Brukseksempel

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

## Parametrar og returverdiar

- `dom`：vertsnoden for montering
- `item_li`: Konfigurasjonsarray for faneblad `[[val, label, renderPanel?, labelRender?], ...]`, der `label` alltid er ei streng, og `labelRender(btn)` vert brukt til å leggje tilpassa innhald i knappen
- `active_val`：standardverdi for den valde posten
- `onChange(val)`：tilbakekalling ved endring av vald post
- `store_key`：valfri `localStorage`-persteringsnøkkel
- Returnerer `[setVal, setLabels, unmount]`: funksjon for aktivt skifting, funksjon `setLabels([label, ...])` for å oppdatere fanebladteksten etter posisjon og ein oppryddingsfunksjon
