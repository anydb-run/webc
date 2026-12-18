# Komponent for faneveksling (støtter sømløse innbøyde hjørner og varig lagring)

Plattformuavhengig fanebalk-komponent som støtter ren navigasjonsbytte, tilpasset fanerendering og sømløse faneflikker med innholdspaneler og avrundede konkave hjørner.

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

## Parametere og returverdier

- `dom`: Vertsnoden som komponenten festes til
- `item_li`: Fanekonfigurasjonsarray `[[val, label, renderPanel?, labelRender?], ...]`, der `label` alltid er en streng, og `labelRender(btn)` brukes til å montere tilpasset innhold i knappen
- `active_val`: Verdien til elementet som er valgt som standard
- `onChange(val)`: Callback som utløses når valgt fane endres
- `store_key`: Valgfritt nøkkelnavn for persistens i `localStorage`
- Returnerer `[setVal, setLabels, unmount]`: aktiv byttefunksjon, funksjon for å oppdatere fanetekst etter posisjon `setLabels([label, ...])` og oppryddingsfunksjon
