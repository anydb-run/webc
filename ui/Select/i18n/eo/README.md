# Likva-vitra malsuprenira elektilo

Per pura funkcio fiksita ŝvebanta ŝtonitavitra malsuprenira elekta kontrolo, kiu subtenas dinamikan ĝisdatigon de la opciaj tekstoj dum ekzekuto, ŝanĝon per klavara direkttastoj kaj fermadon per eksterklako.

## Ĉefaj punktoj de aliro

Uzu `[value, label, meta?]` por reprezenti elementon. Post kiam uzanto elektas, aktivigiĝas `onChange(value)`. Voko de `setVal(value)` per programo defaŭlte ĝisdatigas silente; se samtempa sciigo estas bezonata, transdonu `setVal(value, true)`. `init(opt_li, val?)` samtempe ĝisdatigas la opciojn kaj la elektitan valoron; se la valoro estas preterlasita, konserviĝas la ankoraŭ valida elekto, alie oni elektas la unuan elementon; dum malmuntado voku `unmount()`.

## Ekzemplo de uzo

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametroj kaj returnaj valoroj

- `dom`: la gastiga nodo por montado
- `opt_li`：listo de opcio-tuploj `[[value, label, meta?], ...]`, kie `meta` estas malfortigita helpa teksto dekstre, ekz. la nombro da artikoj, uzante egallarĝajn ciferojn
- `val`: la defaŭlta elektita valoro
- Opcio-nodoj kun `data-val` (valoro), `.OptTxt` (teksto) kaj laŭvola `.OptMeta` (helpa teksto), por faciligi rehidratiĝon laŭ la DOM post klonado
- `onChange(val)`: revena funkcio kiam la opcio ŝanĝiĝas
- `Select(dom, onChange?)` redonas `{ init, setVal, getVal, unmount }`. `getVal()` legas la nunan valoron; `init` ne aktivigas `onChange`.
