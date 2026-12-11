# Roghnaiche-sìos le gloine leaghan

Smachd roghnaiche-sìos leumach ghloine-fhroise, air a dhealbhadh le gnìomh lom, a tha a' toirt taic do theacsa nan roghainnean a ùrachadh gu dinimigeach aig àm ruith, siubhal le putanan stiùiridh a' mhodhlain, agus dùnadh le briogadh taobh a-muigh.

## Eisimpleir cleachdaidh

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- A' tilleadh `{ setVal, getVal, setOpts, unmount }`: gnìomhan airson luach a shuidheachadh, luach a ghlacadh, roghainnean a ùrachadh gu dinimigeach, agus gnìomh glanaidh tuairce
