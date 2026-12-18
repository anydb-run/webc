# Roghnaiche-sìos le gloine leaghan

Smachd roghnaiche-sìos leumach ghloine-fhroise, air a dhealbhadh le gnìomh lom, a tha a' toirt taic do theacsa nan roghainnean a ùrachadh gu dinimigeach aig àm ruith, siubhal le putanan stiùiridh a' mhodhlain, agus dùnadh le briogadh taobh a-muigh.

## Eisimpleir cleachdaidh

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

## Paramadairean agus luachan tilleadh

- `dom`: nòd-aoigheachd airson ceangal
- `opt_li`：liosta de thuinnleanan roghainnean `[[value, label, meta?], ...]`, `meta` na theacsa cuideachail lag air an taobh dheas, mar àireamh nan artaigil, le àireamhan leud-cunbhalach
- `val`: an luach taghte mar bhonnsa
- Tha nòd roghainn air a chlachadh le `data-val` (luach), `.OptTxt` (teacsa) agus `.OptMeta` roghnach (teacsa cuideachail), gus an gabh ath-ghabhail a rèir DOM an dèidh clonadh
- `onChange(val)`: gairm-aiseach nuair a dh’atharraicheas an roghainn
- A' tilleadh `{ setVal, getVal, setOpts, unmount }`: gnìomhan airson luach a shuidheachadh, luach a ghlacadh, roghainnean a ùrachadh gu dinimigeach, agus gnìomh glanaidh tuairce
