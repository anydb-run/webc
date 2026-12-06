# Malpeza natura malsuprenironta elektilo

Malpeza malsuprenironta regilo, kiu uzas travideblan naturan `select` supermetitan per neŭtrala vitroefika etikedo, konsiderante la naturajn elŝprucajn spertojn kaj sur komputilo kaj sur portebla aparato.

## Ekzemplo de uzo

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametroj kaj returnaj valoroj

- `dom`: la gastiga nodo por montado
- `opt_li`: listo de opcioj, kiu akceptas arojn da ĉenoj aŭ du-dimensiajn arojn de formo `[value, label]`
- `val`: la defaŭlta elektita valoro
- `onChange(val)`: revena funkcio kiam la opcio ŝanĝiĝas
- Returnas `[setVal, getVal, unmount]`: funkcioj por meti valoron, akiri valoron kaj malmonti kaj purigi
