# Fljótandi-gler dropniður-veljandi

Sérsmíðað hreint fall: fleygandi dropniður-veljandi úr múluðu gleri, sem styður dynamíska uppfærslu valkostatexta á keyrslutíma, skiptingu með stefnilyklum á lyklaborði og lokun með smelli utan.

## Notkunardæmi

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Stiklar og endurgildi

- `dom`: hýsisnótan til festingar
- `opt_li`: valalisturinn, styður annaðhvort stafalistorða eða tvívíða lista af gerðinni `[value, label]`
- `val`: sjálfgefið valið gildi
- `onChange(val)`: afturkall þegar val breytist
- Skilar `{ setVal, getVal, setOpts, unmount }`: setja gildi, sækja gildi, uppfæra valkosti dynamískt og fjarlægjufall
