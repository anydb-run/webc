# Bàr adhartais ùrachaidh àrd a nochdas le dàil (a' toirt taic do shingilteachd idempotent agus cunntas co-shìnte)

Seall bàr adhartais luchdachaidh a nochdas le dàil aig mullach na h-uinneige-seallaidh; 's e 200 millicheanan an dàil àbhaisteach gus glichtadh bho ghairmean luath a sheachnadh, agus thèid gairmean co-shìnte ioma-thuras a ghluasad gu fèin-obrachail anns an aon bhàr adhartais.

## Prìomh phuingean ceangail

Faodar obair asioncronach fa leth a thoirt gu dìreach do `barRun(fn)`; nuair a thèid an obair a chrìochnachadh no nuair a thilgear mearachd, stadaidh an t-àm-riamh. Nuair a thathar ga cheangal le làimh, feumar an `done` fhèin a shàbhaladh gach turas a thèid `barStart()` a ghairm. Mar eisimpleir, ma thèid `() => barStart()` a thoirt do `setOnStart` an [rùitair](https://webc.site/zh/ui/router), gairmidh an rùitar e nuair a thèid an t-siubhal seo a chrìochnachadh.

## Eisimpleir cleachdaidh

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Paramadairean is às-tharraingean

- `barStart(delay_ms = 200, host = null)`: Tòisich cunntas luchdachaidh aon uair agus till gnìomh-dhùnaidh idempotent `done()`; tha gairm a-rithist air `done()` sàbhailte
- `barRun(fn, delay_ms = 200, host = null)`: Còmhaich gnìomh asioncronach gus am bàr adhartais a thòiseachadh is a chur dheth gu fèin-obrachail, agus till toradh a' ghnìomha
- `barDone(host)`: Cuir crìoch fhrèamhach air a' bhàr adhartais is glan e bho an t-seilbh sònraichte
- `delay_ms`: An t-ùine dàil ann am millicheanan mus nochd am bàr; `0` a' ciallachadh gu bheil e a' nochdadh sa bhad
- `host`: Nod a' chùis airson a' bhàr a cheangal ri; `document.body` mar àbhaist
- Tha an t-às-tharraing àbhaisteach co-ionann ri `barStart`
