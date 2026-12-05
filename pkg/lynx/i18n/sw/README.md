# @webc.site/lynx

Kitiabuku cha kufunga PAPI ya Element ya kiwango cha chini cha [Lynx](https://lynxjs.org/) na daraja la mistari miwili la lugia nyingi, bila React.

Inaandaa primitives za nodi zenye imela zinazolingana na [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), ikirehusisha kodi moja ya components kugusanyika moja kwa moja kuwa `main.lynx.bundle` bila tabaka la mtendaji wa fremu.

## Matumizi

Onyesheo kutoka [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Weka mchoro wa counter ya kati ya mipaka kwenye nodi ya msingi ya ukurasa wa Lynx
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

Wakati wa kuanzia, mstari mkuu na mstari wa nyuma wanaweza tofauti kuunganisha `mtsI18nBind`, `btsI18nBind` na `eventDispatch` ili kukamilisha mchoro na kuandika kwa hitaji:

```js
globalThis.__webcEvent = eventDispatch
```

## API

### Primitives za Nodi na Tukio

Kuingizwa cha chuo kina toa seti ya primitives zenye imela zinazolingana na upande wa Web:

- Uundaji wa nodi: `$new`, `$div`, `$b`, `$span`, `$a` (zinazoingizwa hadi `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) na `$root()`
- Ubadilishaji wa nodi: `$txt(el, text)` (ndani inasimamia `__CreateText` na `__CreateRawText` kwa `WeakMap` na kuunganisha kwenye kasi ndogo ya kuweka upya), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mfumo wa tukio: `$on(el, evt, fn)` hutumia multiplexing ya `__AddEvent` kwa letas na seti ya callbacks (ikiingiza `click` kuwa `tap`); `eventDispatch(token, evt_data)` husafirishwa kutoka kuingizwa cha jumla kushawishi callbacks zilizoandikwa
- Ushirikiano wa nafasi-tambaa: `$esc()` inarudi kazi ya kutenganisha tupu, ikiruhusu biashara kuita bila masharti

### Mzunguko wa Maisha wa Ukurasa na Kuweka Upya

Kuingiza kutoka `@webc.site/lynx/page.js`:

- `pageInit(page)`: Inarekodi nodi ya msingi ya ukurasa `PAGE` na kiambishi cha `__GetElementUniqueID`
- `renderFlagSet(flag)`: Inaonyesha ikiwa iko katika hatua ya mchoro wa sync ya fremu ya kwanza, ambapo hakuna kasi ndogo ya kuweka upya inayozidishwa
- `flushSchedule()` / `flushNow()`: Inachanganya mabadiliko mara kadhaa ya primitives za DOM kupitia kasi ndogo, ikiteja `__FlushElementTree` kwa usawa

### Daraja la Pakiti za Lugha za Mistari Miwili

Kuingiza kutoka `@webc.site/lynx/bridge.js` (majina ya constants `MSG_I18N_LOAD`, `MSG_I18N_DATA` yaaminiwa kwenye `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: Inasikiliza `webc:i18n:data` kwenye mstari mkuu, ikichukua pakiti ya lugha inaiandika kwenye hifadhi ya runtime na kushawisha ukurasa kuweka upya
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: Inasikiliza `webc:i18n:load` kwenye mstari wa nyuma, ikiongeza ombi la pakiti ya JSON nyembamba ya lugha inayolingana kwa `lang_map` na kurudisha kwenye mstari mkuu

### clipWrite

Kuingiza kutoka `@webc.site/lynx/clip.js`, ikitoa maudhui ya clipboard kwenye mnyumbaji kupitia `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Kuingiza kutoka `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: Inaweka mwelekeo wa scrolling wa `scroll-view` na kuficha baa za mzunguko za mfumo, inasikiliza tukio la `scroll` na `contentsizechanged` ili kusanisha nafasi ya slider na uwepo, inarudi `[sync, unmount]`.
