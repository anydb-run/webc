# Likva-vitra malsuprenira elektilo

Per pura funkcio fiksita ŝvebanta ŝtonitavitra malsuprenira elekta kontrolo, kiu subtenas dinamikan ĝisdatigon de la opciaj tekstoj dum ekzekuto, ŝanĝon per klavara direkttastoj kaj fermadon per eksterklako.

## Ekzemplo de uzo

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

## Parametroj kaj returnaj valoroj

- `dom`: la gastiga nodo por montado
- `opt_li`：listo de opcio-tuploj `[[value, label, meta?], ...]`, kie `meta` estas malfortigita helpa teksto dekstre, ekz. la nombro da artikoj, uzante egallarĝajn ciferojn
- `val`: la defaŭlta elektita valoro
- Opcio-nodoj kun `data-val` (valoro), `.OptTxt` (teksto) kaj laŭvola `.OptMeta` (helpa teksto), por faciligi rehidratiĝon laŭ la DOM post klonado
- `onChange(val)`: revena funkcio kiam la opcio ŝanĝiĝas
- Returnas `{ setVal, getVal, setOpts, unmount }`: funkcioj por meti valoron, akiri valoron, dinamike refreŝigi opciojn, kaj demonti kaj purigi
