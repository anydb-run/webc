# Komponent for fanebyting (støttar sømlause innskotne hjørne og varleg lagring)

Plattformuavhengig fanebladkomponent som støttar rein navigeringsskifting, tilpassa teikning av faneblad og sømløst fanebladsyn med innhaldspanel og avrunda hjørne.

Når du berre treng ei kort understreksmerkt fanelinje, nyttar du [TabLine](https://webc.site/zh/ui/TabLine). Begge deler valdstatus og tastaturstyring. Piltastane til venstre og høgre syklar mellom faneblada, medan `Home` og `End` flyttar til resp. første og siste.

## Viktige punkt ved integrering

Kvar post må ha minst ei verdi og ei merkelapp. Når du treng tilpassa innhald, sender du i tillegg med `renderPanel(panel)` og `labelRender(button)`. `setVal(value)` utløyser som standard `onChange(value)` når verdien endrar seg. Bruk `setVal(value, false)` når du berre ønskjer å synkronisere grensesnittet. Kall `unmount()` ved avmontering.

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
- Den sjette parameteren `lazy` har som standard verdien `false`. Når du sender `true`, blir `renderPanel` kjøyd fyrst når panelet blir valt for første gong. Innhaldet som er skriven inn, vert halden ved lag når du byter bort frå panelet og sidan kjem attende. Ved asynkron lasting kan panel-tilbakekallet direkte returnere oppryddingsfunksjonen frå [lazyMount](../lazyMount/).
- Returnerer `[setVal, setLabels, unmount]`: funksjon for aktivt skifting, funksjon `setLabels([label, ...])` for å oppdatere fanebladteksten etter posisjon og ein oppryddingsfunksjon
