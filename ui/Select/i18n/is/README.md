# Léttvígður innbyggður fellivalsvælir

Léttvígð fellivalseining sem leggur gegnsæjan innbyggðan `select` yfir hlutlaust glerkenn merki, með innbyggðri sprettiglugga upplifun bæði á skjáborði og farsíma.

## Notkunardæmi

```js
const [setVal, getVal, unmount] = Select(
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
- Endurreturnar `[setVal, getVal, unmount]`: fall til að setja gildi, sækja gildi og hreinsa/uppreita
