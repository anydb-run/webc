# Bàr adhartais ùrachaidh àrd a nochdas le dàil (a' toirt taic do shingilteachd idempotent agus cunntas co-shìnte)

Seall bàr adhartais luchdachaidh a nochdas le dàil aig mullach na h-uinneige-seallaidh; 's e 200 millicheanan an dàil àbhaisteach gus glichtadh bho ghairmean luath a sheachnadh, agus thèid gairmean co-shìnte ioma-thuras a ghluasad gu fèin-obrachail anns an aon bhàr adhartais.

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
