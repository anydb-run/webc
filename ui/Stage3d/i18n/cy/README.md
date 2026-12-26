# Canvas trydymiadol a delwedd wrth gefn statig

By nhawdd, cychwynir WebGPU yn uniongyrchol, heb lun lleoliad wedi'i ddarllen ac heb amser aros am fethiant. Dim ond pryd mae effeithiau symudol wedi'u gwanhau, WebGPU ddim ar gael, cynnig neu darllen yn methu, neu gollwnyddïad dyfais, y gosodir `<img class="StageFallback">` yn ddeinamig gan JS; tynnir hynny'n awtomatig ar ôl adfer y ffram gyntaf.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: Cyfeiriad SVG gefn statig a gyflwynir trwy `import` JS. Nid yw CSS bellach yn defnyddio `::before` na `--stage-image`.

- `poseMake()`: Creu cyflwr animeiddio'r parwr hwn.
- `render(device, canvas, pose)`: Yn dychwelyd `[draw, stop, drop]` yn asynchronaidd. Pan na ellir cyflwyno ffrâm, bydd `draw(force, rect)` yn dychwelyd `false`; gall `drop()` ryddhau ategion rendro dros dro yn ystod cyfnod segur.
- `animate(host, pose, frame, hide, connect)`: Yn rhwymo'r ddolen yrrwr a mewnbwn ac yn dychwelyd swyddogaeth lanhau. Pan fydd `frame(force, rect, idle)` yn dychwelyd gwerth ffals, bydd y ffrâm hon yn dychwelyd `SKIP`, a bydd ffrâm segur yn dychwelyd `STOP`; defnyddir `hide?.()` i ailosod yn gydamserol wrth adael y ffenestr golygu, cuddio'r dudalen neu leihau effeithiau symud.
- `companion`: Cynfas cydymaith dewisol (e.e. [logo 3D](../../../Word3d/i18n/zh/README.md)), sy'n derbyn `(device, host, pose)` ac yn dychwelyd `[sync, release, reset, connect, rest]` (gellir hepgor y ddau eitem olaf). Nid yw methiant y cynfas cydymaith yn effeithio ar barhau'r prif animeiddiad.
- Os yw lleihau symudiad wedi'i alluogi ar y mowntiad cyntaf, ni fydd y cydran yn gofyn am ddyfais; bydd yn cychwyn ar ôl i symudiad gael ei adfer. Os yw'r ddyfais yn anarferol, mae cychwyn yn methu, mae eithriad rendro, neu mae'r ddyfais yn cael ei cholli, cedwir y ddelwedd statig heb ailgeisio'n awtomatig.
- Yn dychwelyd swyddogaeth ddadfowntio idempotentaidd `unmount()`; ni fydd dadfowntio yn ystod cychwyn asynchronaidd yn achosi i'r ddolen gychwyn eto.
