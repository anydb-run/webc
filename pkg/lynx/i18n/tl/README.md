# @webc.site/lynx

Ang [Lynx](https://lynxjs.org/) na walang React ay may underlying Element PAPI encapsulation at multi-language bridge library na gumagamit ng dual-threading.

Magbigay ng mga node primitive na may parehong signature gaya ng [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), para ang iisang component code ay direktang ma-compile bilang `main.lynx.bundle` nang hindi nangangailangan ng framework runtime layer.

## Gamitin

Demo mula sa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// I-mount ang cross-platform counter view sa root node ng Lynx page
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

Ang main thread at background thread ay maaaring kumonekta sa `mtsI18nBind`, `btsI18nBind`, at `eventDispatch` ayon sa pagkakasunod-sunod kapag nagsimula upang makumpleto ang rendering at on-demand na pagkuha:

```js
globalThis.__webcEvent = eventDispatch
```

## Interface

### Mga Primitibo ng Node at Event

I-export ang default entry point at isang koleksyon ng mga orihinal na termino na may parehong pirma tulad ng sa Web:

- Paglikha ng node: `$new`, `$div`, `$b`, `$span`, `$a` (naka-map sa `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) at `$root()`
- Pag-update ng node: `$txt(el, text)` (sa loob, pinapanatili ang `__CreateText` at `__CreateRawText` gamit ang `WeakMap` at isinasama ang mga ito sa microtask refresh), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mekanismo ng event: Ang `$on(el, evt, fn)` ay gumagamit ng token at callback collection para i-multiplex ang `__AddEvent` (ini-map ang `click` sa `tap`); ipinapasa ng `eventDispatch(token, evt_data)` mula sa global entry point ang mga trigger sa mga nakarehistrong callback
- Ang placeholder ay compatible: ang `$esc()` ay nagbabalik ng isang no-op na unbind function, na nagpapadali para sa business logic na tawagin ito nang walang kondisyon.

### Lifecycle at refresh ng page

I-import mula sa `@webc.site/lynx/page.js`:

- `pageInit(page)`: Itatala ang root node ng page na `PAGE` at ang identifier na `__GetElementUniqueID`
- `renderFlagSet(flag)`: Mamarkahan kung nasa yugto ng first-frame synchronous rendering; sa panahong ito, hindi magdaragdag ng karagdagang microtask sa queue para sa refresh
- `flushSchedule()` / `flushNow()`: Pagsasamahin ang maraming pagbabago sa DOM primitives gamit ang microtask, at isang beses na tatawagin ang `__FlushElementTree`

### Bridge para sa language pack sa dalawang thread

I-import mula sa `@webc.site/lynx/bridge.js` (ang mga pangalan ng constant na `MSG_I18N_LOAD` at `MSG_I18N_DATA` ay naka-define sa `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: Mag-listen sa `webc:i18n:data` sa main thread; kapag natanggap ang language pack, isulat ito sa runtime cache at i-trigger ang page refresh
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: Mag-listen sa `webc:i18n:load` sa background thread, i-request ang compact JSON package para sa kaukulang wika ayon sa `lang_map`, at ibalik ito sa main thread

### clipWrite

I-import mula sa `@webc.site/lynx/clip.js`, at gamitin ang `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` para isulat ang nilalaman sa clipboard ng host.

### scrollBind

I-import mula sa `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: Itatakda ang scroll direction ng `scroll-view` at itatago ang system scroll bar; mag-li-listen sa mga event na `scroll` at `contentsizechanged` para i-sync ang posisyon at opacity ng slider, at magbabalik ng `[sync, unmount]`.
