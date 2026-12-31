# Fljótandi-gler dropniður-veljandi

Sérsmíðað hreint fall: fleygandi dropniður-veljandi úr múluðu gleri, sem styður dynamíska uppfærslu valkostatexta á keyrslutíma, skiptingu með stefnilyklum á lyklaborði og lokun með smelli utan.

## Aðgangsaðferðir

Notað er `[value, label, meta?]` til að lýsa einum lið. Þegar notandi velur er `onChange(value)` keyrt. Þegar forritið kallar `setVal(value)` uppfærast gildið þögn sem staðlað; til samhliða tilkynningar skal kalla `setVal(value, true)`. `init(opt_li, val?)` uppfærir valkosti og valið gildi samtímis – ef gildi er sleppt er gildur valið haldið áfram, annars er fyrsti liðurinn valdur. Við aflösun skal kalla `unmount()`.

## Notkunardæmi

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Stiklar og endurgildi

- `dom`: hýsisnótan til festingar
- `opt_li`：listi yfir valþrep á formi `[[value, label, meta?], ...]`, þar sem `meta` er daurinn hjálpartexti til hægri, t.d. fjöldi greina, sýndur með tölum af jafnbreidd
- `val`: sjálfgefið valið gildi
- Valhnútar bera `data-val` (gildi), `.OptTxt` (texti) og valfrjálsa `.OptMeta` (hjálpartexti), sem auðveldar enduruppfyllingu út frá DOM eftir afritun
- `onChange(val)`: afturkall þegar val breytist
- `Select(dom, onChange?)` skilar `{ init, setVal, getVal, unmount }`. `getVal()` les núverandi gildi og `init` kallar ekki `onChange`.
