# Roghadair-sìos dùthchasach aotrom

Smachd-sìos aotrom a chleachdas `select` dùthchasach follaiseach le leubail neodrach de ghlainneachd, a’ toirt eòlas pop-up dùthchasach do dhèideag agus gluais.

## Eisimpleir cleachdaidh

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Paramadairean agus luachan tilleadh

- `dom`: nòd-aoigheachd airson ceangal
- `opt_li`: liosta roghainnean, a’ gabhail le liosta sreathan no liosta dà-mheudach `[value, label]`
- `val`: an luach taghte mar bhonnsa
- `onChange(val)`: gairm-aiseach nuair a dh’atharraicheas an roghainn
- Tilleadh `[setVal, getVal, unmount]`: gnìomhan airson luach a shuidheachadh, luach a ghlacadh, agus dì-cheangal is glanadh
