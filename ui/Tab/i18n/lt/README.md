# Skirtukų perjungimo komponentas (su bešviūliais išgaubtais kampais ir išsaugojimu)

Tarpplatforminis skirtukų juostos komponentas, palaikantis grynąjį navigacijos perjungimą, pasitaikytą skirtukų atvaizdavimą ir bešvarį įgaubtų kampų skirtukų vaizdą su turinio panelėmis.

## Naudojimo pavyzdys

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

## Parametrai ir grąžinamosios reikšmės

- pririnkti priimančiąją mazgą
- `item_li`: skirtukų konfigūracijos masyvas `[[val, label, renderPanel?, labelRender?], ...]`, `label` yra fiksuota eilutė, `labelRender(btn)` naudojamas prisitaikyto turinio prisegimui mygtuke
- `active_val`：numatytasis pasirinktas elementas
- onChange(val): pasirinkto elemento pasikeitimo grįžtamasis skambutis
- `store_key`: pasirenkamas `localStorage` išsaugojimo rakto pavadinimas
- Grąžina `[setVal, setLabels, unmount]`: aktyvaus perjungimo funkcija, skirtuko teksto atnaujinimo pagal poziciją funkcija `setLabels([label, ...])` ir valymo funkcija
