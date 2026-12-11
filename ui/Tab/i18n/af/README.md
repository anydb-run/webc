# Oortjieskakelkomponent（ondersteun naatlose ingeknypte hoeke en persistering）

Platformoorskrydende oortjiebalkkomponent wat suiwer navigasieskakeling, funksiegebaseerde dinamiese oortjies en 'n naatlose ingeknypte-oortjie-aansig met inhoudpanele ondersteun.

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
- `item_li`: etiketkonfigurasie-reeks `[[val, label, renderPanel?], ...]`, waar `label` ’n tekenreeks of funksie kan wees
- `active_val`: waarde van die standaard geselekteerde item
- `onChange(val)`：opsie-wysigings-terugskakelaar
- `store_key`：Opsionele sleutelnaam vir `localStorage`-duurzaamheid
- Gee `[setVal, setLabels, unmount]` terug: aktiewe skakelfunksie, ter-plakse etikettteks-opdateringsfunksie en skoonmaakfunksie
