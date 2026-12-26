# Cysylltu storfa leol â chyflwr y dudalen yn ddeugyfeiriadol

Yn y porwr, cysylltir gwerthiau testun yn ôl enw allwedd. Defnyddir [store](https://webc.site/zh/ui/store) i ddarllen a ysgrifennu localStorage, [rx](https://webc.site/zh/ui/rx) i gyngyrchu enghreifftiau ar yr un dudalen, a [dom](https://webc.site/zh/ui/dom) i rannu gwrandoethau storage ar draws tabiau.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- Derbynt `storeBind(key, apply)` enw allwedd nad yw'n wag a ffwythiant diweddaru. Ar y cysylltiad cyntaf, galwir `apply(value)` ar unwaith. Os nad oes cofnod neu os nad yw'r storfa ar gael, defnyddir string gwag.
- Mae `save(value)` yn ysgrifennu'r string ac yn hysbysu cysylltiadau eraill â'r un enw, heb ysgrifennu yn ôl i'r dechrydd. Ni chaiff gwerthau dup eu hysbysu. Pan newidir neu glirir cofnodion ar draws tabiau, darllenir yr allwedd honno eto.
- Defnyddir enwau allwedd gwahanol ar gyfer meysydd gwahanol. Hyd yn oed pan nad yw'r storfa ar gael, gellir dal i gyngyrchu enghreifftiau sydd wedi'u gosod ar y dudalen bresennol.
- Mae `unbind()` yn datgysylltu ac yn analluogi'r ffwythiant ysgrifennu a ddychwelwyd y tro hwn. Gellir ei alw droeon.
