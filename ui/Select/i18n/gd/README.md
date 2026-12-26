# Roghnaiche-sìos le gloine leaghan

Smachd roghnaiche-sìos leumach ghloine-fhroise, air a dhealbhadh le gnìomh lom, a tha a' toirt taic do theacsa nan roghainnean a ùrachadh gu dinimigeach aig àm ruith, siubhal le putanan stiùiridh a' mhodhlain, agus dùnadh le briogadh taobh a-muigh.

## Prìomh phuingean ceangail

Cleachd `[value, label, meta?]` airson aon earrann a chur an cèill. Nuair a roghnaicheas an neach-cleachdaidh e, thèid `onChange(value)` a bhrosnachadh. Nuair a ghairmeas am prògram `setVal(value)`, thèid an luach ùrachadh gu sàmhach mar àbhaist; ma tha feum air fiosrachadh co-òrdanaichte, cuir `setVal(value, true)` a-steach. Bidh `init(opt_li, val?)` ag ùrachadh nan roghainnean agus an luach taghte aig an aon àm; ma thèid an luach fhàgail às, cumaidh e an roghainn a tha fhathast dligheach, cus a' chiad earrann a thèid a taghadh. Nuair a thèid a dhì-cheangal, gairm `unmount()`.

## Eisimpleir cleachdaidh

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Paramadairean agus luachan tilleadh

- `dom`: nòd-aoigheachd airson ceangal
- `opt_li`：liosta de thuinnleanan roghainnean `[[value, label, meta?], ...]`, `meta` na theacsa cuideachail lag air an taobh dheas, mar àireamh nan artaigil, le àireamhan leud-cunbhalach
- `val`: an luach taghte mar bhonnsa
- Tha nòd roghainn air a chlachadh le `data-val` (luach), `.OptTxt` (teacsa) agus `.OptMeta` roghnach (teacsa cuideachail), gus an gabh ath-ghabhail a rèir DOM an dèidh clonadh
- `onChange(val)`: gairm-aiseach nuair a dh’atharraicheas an roghainn
- Tha `Select(dom, onChange?)` a' tilleadh `{ init, setVal, getVal, unmount }`. Leughaidh `getVal()` an luach làithreach; cha bhrosnaich `init` `onChange`.
