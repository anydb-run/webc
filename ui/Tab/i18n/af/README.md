# Oortjieskakelkomponent（ondersteun naatlose ingeknypte hoeke en persistering）

'n Multiplatform-bladsypaneelkomponent wat suiwer navigasieskakeling, pasgemaakte bladsyweergawe en 'n naatlose ingesnyde-hoek-bladsy-uitlek met inhoudspanele ondersteun.

Gebruik [TabLine](https://webc.site/zh/ui/TabLine) wanneer slegs 'n kort onderstreepte tabbalk nodig is. Albei deel geselekteerde status en sleutelbordnavigasie. Die linker- en regterpylpunte skuif siklies tussen items, en `Home` en `End` beweeg na die eerste of laaste item.

## Belangrike integrasiepunte

Elke item moet ten minste 'n waarde en 'n etiket verskaf. Gee `renderPanel(panel)` en `labelRender(button)` aan wanneer aangepaste inhoud nodig is. `setVal(value)` aktiveer standaard `onChange(value)` wanneer die waarde verander; gebruik `setVal(value, false)` om slegs die koppelvlak te sinchroniseer. Roep `unmount()` aan by ontmontering.

## Gebruiksvoorbeeld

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

## Parameters en teruggawes

- `dom`: die gasheerknoop waaraan gekoppel word
- `item_li`: bladsyeopstellingskikryf `[[val, label, renderPanel?, labelRender?], ...]`, waar `label` vas 'n tekenreeks is en `labelRender(btn)` gebruik word om pasgemaakte inhoud binne die knoppie te koppel
- `active_val`: waarde van die standaard geselekteerde item
- `onChange(val)`：opsie-wysigings-terugskakelaar
- `store_key`：Opsionele sleutelnaam vir `localStorage`-duurzaamheid
- Die sesde parameter `lazy` is standaard `false`. Wanneer `true` oorgedra word, word `renderPanel` slegs uitgevoer wanneer 'n paneel die eerste keer geselekteer word; as jy wegskakel en terugkom, bly die reeds ingetipte inhoud behoue. Vir asynchrone laaiering kan die paneel-terugroepfunksie direk die opruimfunksie van [lazyMount](../lazyMount/) teruggee.
- Gee `[setVal, setLabels, unmount]` terug: 'n aktiewe skakelfunksie, 'n funksie om bladsyetekste volgens posisie by te werk `setLabels([label, ...])` en 'n skoonmaakfunksie
