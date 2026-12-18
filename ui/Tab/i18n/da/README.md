# Komponent til skift mellem faner (understøtter sømløse indbøjede hjørner og persistens)

Komponent til tværplatformsfaneblade, der understøtter ren navigationsskift, brugerdefineret gengivelse af faneblade samt en sømløs indskårne-hjørner-visning med indholdspaneler.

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
- `item_li`: Konfigurationsarray for faneblade `[[val, label, renderPanel?, labelRender?], ...]`, hvor `label` altid er en streng, og `labelRender(btn)` bruges til at montere brugerdefineret indhold i knappen
- `active_val`: Værdien for den valgte fane som standard
- `onChange(val)`: Callback, der udløses, når den valgte fane ændres
- `store_key`: Valgfrit nøgle navn til persistens i `localStorage`
- Returnerer `[setVal, setLabels, unmount]`: funktion til aktivt skift, funktion `setLabels([label, ...])` til at opdatere fanetekst efter position samt oprydningsfunktion
