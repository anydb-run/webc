# @webc.site/lynx

Fframwaith Element PAPI sylfaenol a llyfr bont dwy-niadwedd amlieithog [Lynx](https://lynxjs.org/) heb React.

Nudd prif ddulliau nod sy'n gyson ag arysymiad [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), gan ganiatáu i'r un cod cydran gael ei gyfansoddi'n uniongyrchol i `main.lynx.bundle` heb haen rhedeg fframwaith.

## Defnyddio

Arddangos o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Rhwym golygfa cyfrifwr croes-furf ar gystrawen gwreiddiol tudalen Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Ar ddechrau'r prif ffrwd a'r ffrwd cefndrol, gellir cysylltu `mtsI18nBind`, `btsI18nBind` ac `eventDispatch` yn unigol i gwblhau darluniad a thynnu ar gais:

```js
globalThis.__webcEvent = eventDispatch
```

## Rhyngwyneb

### Prif ddulliau nod a digwyddiad

Mae'r fynegyn rhagosodol yn allforio set o brif ddulliau sy'n gyson ag arysymiad y pen Web:

- Creu nod: `$new`, `$div`, `$b`, `$span`, `$a` (mapio at `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) a `$root()`
- Diweddaru nod: `$txt(el, text)` (yn cynnal `__CreateText` a `__CreateRawText` mewnol drwy `WeakMap` ac yn cyfuno â phuriddio microdull), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mechnïem digwyddiad: Mae `$on(el, evt, fn)` yn aml-lwybr `__AddEvent` ar sail deunydd ac ymgyrch adborth (mapio `click` at `tap`); mae `eventDispatch(token, evt_data)` yn cael ei drosglwyddo gan y fynegyn byd-eang i gwynhau adborth wedi eu cofrestru
- Cydnawsedd lleoliad: Mae `$esc()` yn dychwelyd ffwythiant datgysylltu dim-gweithredu, gan wneud modd i gweithgareddau busnes ei galw heb amod

### Oes oes tudalen a adnewyddu

Mewnosod o `@webc.site/lynx/page.js`:

- `pageInit(page)`: Cofnodi nod gwreiddiol y dudalen `PAGE` a dynodiad `__GetElementUniqueID`
- `renderFlagSet(flag)`: Nodi a yw mewn cam darluniad cydsync ffyrffrâm cyntaf, heb bwyo microdull puriddio ychwanegol yn ystod hynny
- `flushSchedule()` / `flushNow()`: Cyfuno nifer o newidiadau prif ddulliau DOM drwy microdull, ac yn galw `__FlushElementTree` mewn un ffordd

### Pontio pecyn iaith dwy-ffrwd

Mewnosod o `@webc.site/lynx/bridge.js` (mae enwau'r cysonion `MSG_I18N_LOAD`, `MSG_I18N_DATA` wedi eu diffinio yn `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: Gwrando ar `webc:i18n:data` ar y prif ffrwd; ar dderbyn pecyn iaith, ysgrifennu i gache rhedeg a chwynhau adnewyddu tudalen
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: Gwrando ar `webc:i18n:load` ar y ffrwd cefndrol; yn ôl `lang_map`, gofyn am baryn JSON cyflym yr iaith gyfatebol ac anfon yn ôl at y prif ffrwd

### clipWrite

Mewnosod o `@webc.site/lynx/clip.js`, yn ysgrifennu cynnwys gludfwr at y hos drwy `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Mewnosod o `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: Gosod cyfeiriad sgrolio `scroll-view` ac cuddio bar sgrolio'r system; gwrando ar ddigwyddiadau `scroll` a `contentsizechanged` i gydsyncio safle'r sleidr a'i dryloywedd; yn dychwelyd `[sync, unmount]`.
