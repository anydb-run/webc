# Hilbijêrê daketî yê şûşeya şil

Kontrola hilbijêrê daketî ya veqetandî yê şûşeya mat, ku bi fonksiyoneke saf hatiye çêkirin; piştgirî dide nûkirina dinîmîk a nivîsên vebijarkan di dema xebatê de, guhertin bi tîpên aliyî yên klavyeyê û girtin bi klîkeke derveyî.

## Mînaka bikaranînê

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametre û nirxên vegerandî

- `dom`: girêdana hostê ya veqetandî
- `opt_li`: lîsteya vebijarkan, piştgirî ji rêzika têgehan an jî rêzika du-alî ya `[value, label]`
- `val`: nirxa bingehîn a hilbijartî
- `onChange(val)`: bixistina vegerandinê ya guherîna vebijêrkê
- `{ setVal, getVal, setOpts, unmount }` vedigerîne: fonksiyonên danîna nirxê, standina nirxê, nûkirina dinîmîk a vebijarkan û rakirin û paqijkirinê
