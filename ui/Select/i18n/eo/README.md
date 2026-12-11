# Likva-vitra malsuprenira elektilo

Per pura funkcio fiksita ŝvebanta ŝtonitavitra malsuprenira elekta kontrolo, kiu subtenas dinamikan ĝisdatigon de la opciaj tekstoj dum ekzekuto, ŝanĝon per klavara direkttastoj kaj fermadon per eksterklako.

## Ekzemplo de uzo

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- Returnas `{ setVal, getVal, setOpts, unmount }`: funkcioj por meti valoron, akiri valoron, dinamike refreŝigi opciojn, kaj demonti kaj purigi
