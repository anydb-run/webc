# Komponent for fanebyting (støttar sømlause innskotne hjørne og varleg lagring)

Plattformuavhengig fanelinjekomponent som støttar rein navigasjonsbyting, funksjonelle dynamiske faner og sømlause fanevisingar med innskotne hjørne og innhaldspaneler.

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
- `item_li`：fanesetjingsmatrise `[[val, label, renderPanel?], ...]`, der `label` støttar streng eller funksjon
- `active_val`：standardverdi for den valde posten
- `onChange(val)`：tilbakekalling ved endring av vald post
- `store_key`：valfri `localStorage`-persteringsnøkkel
- Returnerer `[setVal, setLabels, unmount]`: funksjonen for aktivt byte, funksjonen for å oppdatere etikettteksten på staden og oppryddingsfunksjonen
