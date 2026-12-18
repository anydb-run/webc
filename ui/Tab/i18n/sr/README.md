# Komponenta za prebacivanje kartica (sa podrškom za besprekorne udubljene uglove i perzistenciju)

Кросплатформени компонент траке са табовима који подржава чисто навигацијско преbacивање, прилагођено рендеровање табова и безбеман приказ табова са заобљеним угловима и панелима садржаја.

## Primer upotrebe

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

## Parametri i povratne vrednosti

- `dom`: domaćinski čvor za montiranje
- `item_li`: низ конфигурације табова `[[val, label, renderPanel?, labelRender?], ...]`, где је `label` увек ниска, а `labelRender(btn)` служи за монтирање прилагођеног садржаја унутар дугмета
- `active_val`: vrednost podrazumevano izabrane kartice
- `onChange(val)`: povratna funkcija pri promeni izabrane kartice
- `store_key`: opcionalni ključ za trajno čuvanje u `localStorage`
- Враћа `[setVal, setLabels, unmount]`: функцију за активно преbacивање, функцију `setLabels([label, ...])` за ажурирање текста табова по позицији и функцију за чишћење
