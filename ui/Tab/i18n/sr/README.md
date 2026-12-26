# Komponenta za prebacivanje kartica (sa podrškom za besprekorne udubljene uglove i perzistenciju)

Кросплатформени компонент траке са табовима који подржава чисто навигацијско преbacивање, прилагођено рендеровање табова и безбеман приказ табова са заобљеним угловима и панелима садржаја.

Када је потребна само кратка трака са ознакама испод, користите [TabLine](https://webc.site/zh/ui/TabLine). Обе компоненте деле стање избора и радње преко тастатуре. Стрелицама лево и десно прелазите у кругу, а `Home` и `End` пребацују на почетак односно крај.

## Кључне тачке интеграције

Свака ставка мора имати бар вредност и ознаку. За прилагођен садржај проследите и `renderPanel(panel)` и `labelRender(button)`. `setVal(value)` по подразумеваним подешавањима покреће `onChange(value)` када се вредност промени; за синхронизацију само интерфејса користите `setVal(value, false)`. При уклањању позовите `unmount()`.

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
- Шести параметар `lazy` по подразумеваним подешавањима је `false`. Када се проследи `true`, `renderPanel` се извршава тек при првом избору сваког панела, а при повратку задржава већ унете податке. За асинхрону учитавању, повратна функција панела може директно вратити функцију за чишћење из [lazyMount](../lazyMount/).
- Враћа `[setVal, setLabels, unmount]`: функцију за активно преbacивање, функцију `setLabels([label, ...])` за ажурирање текста табова по позицији и функцију за чишћење
