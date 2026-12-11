# Komponent for faneveksling (støtter sømløse innbøyde hjørner og varig lagring)

Plattformuavhengig fanefeltkomponent som støtter ren navigasjonsveksling, funksjonelle dynamiske faner og sømløs fanevisning med innbøyde hjørner og innholdspaneler.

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
- `item_li`: Konfigurasjonsarray for faner `[[val, label, renderPanel?], ...]`, der `label` kan være en streng eller en funksjon
- `active_val`: Verdien til elementet som er valgt som standard
- `onChange(val)`: Callback som utløses når valgt fane endres
- `store_key`: Valgfritt nøkkelnavn for persistens i `localStorage`
- Returnerer `[setVal, setLabels, unmount]`: funksjonen for aktivt bytte, funksjonen for å oppdatere etikettteksten på stedet og oppryddingsfunksjonen
