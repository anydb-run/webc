# Komponent til skift mellem faner (understøtter sømløse indbøjede hjørner og persistens)

Tværplatformskomponent til fanebjælker, som understøtter rent navigationsskift, funktionsbaserede dynamiske faner og en visning med sømløse indbøjede faneblade med indholdspaneler.

## Brugseksempel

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

## Parametre og returværdier

- `dom`: Værtnoden, som komponenten knyttes til
- `item_li`: Konfigurationsarray for faner `[[val, label, renderPanel?], ...]`, hvor `label` kan være en streng eller en funktion
- `active_val`: Værdien for den valgte fane som standard
- `onChange(val)`: Callback, der udløses, når den valgte fane ændres
- `store_key`: Valgfrit nøgle navn til persistens i `localStorage`
- returnerer `[setVal, setLabels, unmount]`：aktiv skiftefunktion, funktion til at opdatere etikettekst på stedet samt oprydningsfunktion
