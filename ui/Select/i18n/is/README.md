# Fljótandi-gler dropniður-veljandi

Sérsmíðað hreint fall: fleygandi dropniður-veljandi úr múluðu gleri, sem styður dynamíska uppfærslu valkostatexta á keyrslutíma, skiptingu með stefnilyklum á lyklaborði og lokun með smelli utan.

## Notkunardæmi

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Stiklar og endurgildi

- `dom`: hýsisnótan til festingar
- `opt_li`：listi yfir valþrep á formi `[[value, label, meta?], ...]`, þar sem `meta` er daurinn hjálpartexti til hægri, t.d. fjöldi greina, sýndur með tölum af jafnbreidd
- `val`: sjálfgefið valið gildi
- Valhnútar bera `data-val` (gildi), `.OptTxt` (texti) og valfrjálsa `.OptMeta` (hjálpartexti), sem auðveldar enduruppfyllingu út frá DOM eftir afritun
- `onChange(val)`: afturkall þegar val breytist
- Skilar `{ setVal, getVal, setOpts, unmount }`: setja gildi, sækja gildi, uppfæra valkosti dynamískt og fjarlægjufall
