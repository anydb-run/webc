# Fitxa-truke osagaia (ukitu gabeko erpin malkarrak eta iraunkortasuna onartzen dituena)

Plataforma anitzetarako etiketa-barrako osagaia, nabigazio-puruko trukeak, etiketen errendatze pertsonalizatua eta eduki-panelak dituzten izkinak biribildutako fitxa-ikuspegi arin eta etengabeak onartzen dituena.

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
- `[setVal, setLabels, unmount]` itzultzen du: aktiboki trukatzearen funtzioa, posizioaren arabera etiketen testua eguneratzeko `setLabels([label, ...])` funtzioa eta garbitze-funtzioa
