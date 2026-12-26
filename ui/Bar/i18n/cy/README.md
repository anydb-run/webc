# Bar cynnydd adnewyddu ar y brig sy’n ymddangos ar ôl oedi (yn cefnogi un enghraifft idempotent a chyfrif galwadau cydamserol)

Yn dangos bar cynnydd llwytho sy’n ymddangos ar ôl oedi ar frig y porthladd, gydag oedi rhagosodedig o 200 milieiliad i osgoi fflachio gan geisiadau cyflym, ac mae galwadau cydamserol lluosog yn cael eu cyfuno’n awtomatig i’r un bar cynnydd.

## Pwyntiau integreiddio

Mae tasg asincronol sengl yn gallu cael ei rhoi'n uniongyrchol i `barRun(fn)`; pan fydd y gweithredu'n gorffen neu'n daflu gwall, bydd y timer yn stopio. Wrth integreiddio â llaw, rhaid cadw `done` eich hun bob tro y galwir `barStart()`. Er enghraifft, rhodir `() => barStart()` i `setOnStart` [router](https://webc.site/zh/ui/router), a bydd y router yn ei alw pan fydd y navigiad presennol yn dod i ben.

## Enghraifft o ddefnydd

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Paramedrau ac allforion

- `barStart(delay_ms = 200, host = null)`: Yn cychwyn un cyfrif llwytho ac yn dychwelyd ffwythiant gorffen `done()` idempotent; mae galw `done()` dro ar ôl tro yn ddiogel
- `barRun(fn, delay_ms = 200, host = null)`: Yn lapio tasg anghydamserol i gychwyn a stopio’r bar cynnydd yn awtomatig ac i ddychwelyd canlyniad y dasg
- `barDone(host)`: Yn gorfodi’r bar cynnydd ar y gwesteiwr penodedig i orffen ac yn ei glirio
- `delay_ms`: Yr oedi mewn milieiliadau cyn ymddangos; mae `0` yn golygu ymddangos ar unwaith
- `host`: Nod y cynhwysydd i fowntio’r bar ynddo; `document.body` yw’r rhagosodedd
- Mae’r allforiad rhagosodedig yr un fath â `barStart`
