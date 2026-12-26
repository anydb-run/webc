# Fitxa-truke osagaia (ukitu gabeko erpin malkarrak eta iraunkortasuna onartzen dituena)

Plataforma anitzetarako etiketa-barrako osagaia, nabigazio-puruko trukeak, etiketen errendatze pertsonalizatua eta eduki-panelak dituzten izkinak biribildutako fitxa-ikuspegi arin eta etengabeak onartzen dituena.

Erabili [TabLine](https://webc.site/zh/ui/TabLine) etiketa-barra laburrak baino ez behar direnean. Biak aukeratutako egoera eta teklatuaren eragiketak partekatzen dituzte. Ezker-eskuineko gezi-teklek aukeraketa txandakatuz aldatzen dute, eta `Home` eta `End` teklek hasierara eta amaierara eramaten dute.

## Integratzeko puntu nagusiak

Elementu bakoitzak gutxienez balioa eta etiketa eskaini behar ditu. Edukia pertsonalizatu behar denean, igorri `renderPanel(panel)` eta `labelRender(button)` ere. `setVal(value)` funtzioak balioa aldatzean berez `onChange(value)` abiarazten du; interfazea soilik sinkronizatzeko, erabili `setVal(value, false)`. Desmuntatzean, deitu `unmount()` funtzioari.

## Erabilera adibidea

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

## Parametroak eta itzulpen-balioak

- `dom`: hostu-nodoa muntatzeko
- `item_li`: etiketen konfigurazio-zerrenda `[[val, label, renderPanel?, labelRender?], ...]`; `label` kate finkoa da, eta `labelRender(btn)` funtzioa botoiaren barruan eduki pertsonalizatua muntatzeko erabiltzen da
- `active_val`: lehenetsitako elementu aukeratuaren balioa
- `onChange(val)`: elementu aukeratua aldatzean deitzen den itzulera-oina
- `store_key`: `localStorage`-eko iraunkortasun-gakoaren izena (aukeragarria)
- Seigarren parametroa den `lazy` balioa `false` da berez. `true` igortzean, panel bakoitzaren `renderPanel` funtzioa lehen aldiz aukeratzen denean baino ez da exekutatzen; panela utzi eta berriro aukeratzean, sartutako edukia mantentzen da. Karga asinkronoa behar denean, panelaren deituak zuzenean itzuli dezake [lazyMount](../lazyMount/) garbiketa-funtzioa.
- `[setVal, setLabels, unmount]` itzultzen du: aktiboki trukatzearen funtzioa, posizioaren arabera etiketen testua eguneratzeko `setLabels([label, ...])` funtzioa eta garbitze-funtzioa
