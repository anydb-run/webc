# Oortjieskakelkomponent（ondersteun naatlose ingeknypte hoeke en persistering）

'n Multiplatform-bladsypaneelkomponent wat suiwer navigasieskakeling, pasgemaakte bladsyweergawe en 'n naatlose ingesnyde-hoek-bladsy-uitlek met inhoudspanele ondersteun.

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
- Gee `[setVal, setLabels, unmount]` terug: 'n aktiewe skakelfunksie, 'n funksie om bladsyetekste volgens posisie by te werk `setLabels([label, ...])` en 'n skoonmaakfunksie
