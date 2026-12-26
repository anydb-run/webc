# Komponent til skift mellem faner (understøtter sømløse indbøjede hjørner og persistens)

Komponent til tværplatformsfaneblade, der understøtter ren navigationsskift, brugerdefineret gengivelse af faneblade samt en sømløs indskårne-hjørner-visning med indholdspaneler.

Bruge [TabLine](https://webc.site/zh/ui/TabLine), når man kun har brug for en kort understregningsbaseret fanefane. De to deler valgt tilstand og tastaturbetjening. Venstre- og højrepil skifter cyklisk, `Home` og `End` springer til henholdsvis første og sidste fane.

## Integrationspunkter

Hver post skal som minimum angive en værdi og en etiket. Ved behov for brugerdefineret indhold overføres derudover `renderPanel(panel)` og `labelRender(button)`. `setVal(value)` udløser som standard `onChange(value)`, når værdien ændres. Benyt `setVal(value, false)`, hvis kun interfacet skal synkroniseres. Ved afinstallation kaldes `unmount()`.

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
- Det sjette parameter `lazy` er som standard `false`. Når `true` overføres, udføres `renderPanel` først, når hvert panel vælges for første gang. Ved at skifte væk og tilbage bevares det allerede indtastede indhold. Ved behov for asynkron indlæsning kan panelets callback direkte returnere oprydningsfunktionen fra [lazyMount](../lazyMount/).
- Returnerer `[setVal, setLabels, unmount]`: funktion til aktivt skift, funktion `setLabels([label, ...])` til at opdatere fanetekst efter position samt oprydningsfunktion
