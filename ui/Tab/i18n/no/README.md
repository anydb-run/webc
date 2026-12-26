# Komponent for faneveksling (støtter sømløse innbøyde hjørner og varig lagring)

Plattformuavhengig fanebalk-komponent som støtter ren navigasjonsbytte, tilpasset fanerendering og sømløse faneflikker med innholdspaneler og avrundede konkave hjørner.

Når du bare trenger en kort understreket fanebar, bruker du [TabLine](https://webc.site/zh/ui/TabLine). Begge deler valgt tilstand og tastaturkontroller. Piltastene til venstre og høyre bytter fane i syklisk rekkefølge, mens `Home` og `End` går til henholdsvis første og siste fane.

## Nøkkelpunkter for integrering

Hvert element må ha minst en verdi og en etikett. For tilpasset innhold sender du med `renderPanel(panel)` og `labelRender(button)`. `setVal(value)` utløser som standard `onChange(value)` når verdien endres; bruk `setVal(value, false)` hvis du bare vil synkronisere grensesnittet. Kall `unmount()` ved avhending.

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
- Den sjette parameteren `lazy` er `false` som standard. Når du sender med `true`, utføres `renderPanel` for hvert panel først når det velges for første gang, og innhold som allerede er skrevet inn beholdes når du bytter bort og kommer tilbake. Ved asynkron lasting kan panelets tilbakekallingsfunksjon returnere opprydningsfunksjonen fra [lazyMount](../lazyMount/) direkte.
- Returnerer `[setVal, setLabels, unmount]`: aktiv byttefunksjon, funksjon for å oppdatere fanetekst etter posisjon `setLabels([label, ...])` og oppryddingsfunksjon
