# @webc.site/lynx

Sen-React [Lynx](https://lynxjs.org/) subniveleca Element PAPI enkapsuligo kaj du-ĝenera multilingva pontolibrero.

Provizas nodajn primumojn kun subskriboj konformaj al tiuj de [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), ebligante ke la sama komponaĵa kodo sen kadra ekzekuta nivelo povas rekta kompiliĝi al `main.lynx.bundle`.

## Uzado

Ekzemplo el [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Alglui la transplatforman kontontan vidon al la radnodo de la Lynx-paĝo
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

La ĉefa ĝenero kaj la fona ĝenero ĉe lanĉo povas respektive konekti `mtsI18nBind`, `btsI18nBind` kaj `eventDispatch` por plenumi renderadon kaj postulan elŝuton:

```js
globalThis.__webcEvent = eventDispatch
```

## Interfaco

### Nodaj kaj eventaj primumoj

La defaŭta enirejo eksportas primuman ensemblon kongruan kun la Web-flankaj signaturoj:

- Noda kreado: `$new`, `$div`, `$b`, `$span`, `$a` (mapitaj al `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) kaj `$root()`
- Noda ĝisdatigo: `$txt(el, text)` (interne administras `__CreateText` kaj `__CreateRawText` laŭ `WeakMap` kaj kunfandigas ilin en mikrotaskan refreŝigon), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Eventa mekanismo: `$on(el, evt, fn)` baze de tokenoj kaj retrovokaj aroj plurvoje kunigas `__AddEvent` (mapante `click` al `tap`); `eventDispatch(token, evt_data)` estas transdonita de la globala enirejo por aktivigi la registritajn retrovokaĵojn
- Stuba kompateco: `$esc()` redonas neefikigan malkupligan funkcion, ebligante al negocoj senkondiĉan vokon

### Paĝa vivdaŭro kaj refreŝigo

Enportita el `@webc.site/lynx/page.js`:

- `pageInit(page)`: registras la paĝan radiknodon `PAGE` kaj la unikan identigilon `__GetElementUniqueID`
- `renderFlagSet(flag)`: markas ĉu oni estas en la sinkrona rendera fazo de la unua kadrato; dum tiu fazo oni ne aldonas kromajn mikrotaskajn refreŝojn al la vico
- `flushSchedule()` / `flushNow()`: per mikrotaskoj kunigas plurajn DOM-primumajn ŝanĝojn kaj unue vokas `__FlushElementTree`

### Du-fadena lingvopaka ponto

Enportita el `@webc.site/lynx/bridge.js` (la konstantaj nomoj `MSG_I18N_LOAD` kaj `MSG_I18N_DATA` estas difinitaj en `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: en la ĉefa faden aŭskultas `webc:i18n:data`; ricevante lingvopakon, skribas ĝin al la funkcianta kaŝmemoro kaj aktivigas paĝan refreŝigon
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: en la fona faden aŭskultas `webc:i18n:load`; laŭ `lang_map` petas la kompaktan JSON-pakon de la koresponda lingvo kaj sendas ĝin reen al la ĉefa faden

### clipWrite

Enportita el `@webc.site/lynx/clip.js`; per `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` skribas klipboardan enhalon al la gastiga sistemo.

### scrollBind

Enportita el `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: agordas la rulumdirekton de `scroll-view` kaj kaŝas la sisteman rulumbreton; aŭskultas `scroll` kaj `contentsizechanged` eventojn por sinkronigi la pozicion kaj travideblecon de la rulumindikilo; redonas `[sync, unmount]`.
