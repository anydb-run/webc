# Skirtukų perjungimo komponentas (su bešviūliais išgaubtais kampais ir išsaugojimu)

Tarpplatforminis skirtukų juostos komponentas, palaikantis gryną navigacijos perjungimą, funkcinius dinamiškus skirtukus ir bešviūlius išgaubtus kampus turintį skirtukų vaizdą su turinio skydeliais.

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
- `item_li`：žymų konfigūracijos masyvas `[[val, label, renderPanel?], ...]`, kuriame `label` gali būti eilutė arba funkcija
- `active_val`：numatytasis pasirinktas elementas
- onChange(val): pasirinkto elemento pasikeitimo grįžtamasis skambutis
- `store_key`: pasirenkamas `localStorage` išsaugojimo rakto pavadinimas
- Grąžina `[setVal, setLabels, unmount]`：aktyvaus perjungimo funkcija, žymų teksto atnaujinimo vietoje funkcija ir valymo funkcija
