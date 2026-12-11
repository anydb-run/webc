# Fitxa-truke osagaia (ukitu gabeko erpin malkarrak eta iraunkortasuna onartzen dituena)

Plataforma anitzetako fitxa-barraren osagaia; nabigazio puruko trukeak, funtzional dinamikoko fitxak eta edukitako panelak dituen ukitu gabeko erpin malkarrak dituen fitxa-ikuspegia onartzen du.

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
- `item_li`: sakaba-konfigurazio zerrenda `[[val, label, renderPanel?], ...]`; `label`-ek kate edo funtzioa onartzen du
- `active_val`: lehenetsitako elementu aukeratuaren balioa
- `onChange(val)`: elementu aukeratua aldatzean deitzen den itzulera-oina
- `store_key`: `localStorage`-eko iraunkortasun-gakoaren izena (aukeragarria)
- `[setVal, setLabels, unmount]` itzultzen du: aktiboki txandakatzeko funtzioa, etiketen testua bere lekuan eguneratzeko funtzioa eta garbiketa-funtzioa
