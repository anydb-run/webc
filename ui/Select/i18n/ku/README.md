# Hilbijêra derxistina jêr a xwezayî ya kêmkirî

Kontrola kêmkirî ya derxistina jêr ku `select`a xwezayî ya zelal bi etîketên bi tekstûra camê yên bêalî re li ser hev datîne, û hem ji bo sermaseyê hem jî ji bo mobîlê ezmûna derxistina xwezayî peyda dike.

## Mînaka bikaranînê

```js
const [setVal, getVal, unmount] = Select(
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
- Vegerandina `[setVal, getVal, unmount]`: fonksiyonên danîna nirxê, standina nirxê û paqijkirina rakirinê
